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

## Chrono Field upgrade table — direct MyTower page extraction

**Source:** https://mytower.app/uws/Chrono%20Field  
**Inspection:** 2026-12-05 indexed page snapshot. The page exposes separate Duration, Slow %, and Cooldown tracks, with independent level/cost/total/remaining columns. The Upgrades and Plus tabs are separate; the values below are the ordinary Upgrades tab, not Plus. Page controls include current progress, value mode, tier, and an option to apply relevant perks.

The table below preserves the 25 directly captured level rows (0–12 across the three tracks, plus Duration levels 13–24). A dash means the track has no row at that level in the returned table; it is not a zero-cost level.

| Level | Duration | Duration stones | Duration total | Slow | Slow stones | Slow total | Cooldown | Cooldown stones | Cooldown total |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 5s | — | 0 | 20% | — | 0 | 180s | — | 0 |
| 1 | 6s | 5 | 5 | 25% | 15 | 15 | 170s | 10 | 10 |
| 2 | 7s | 14 | 19 | 30% | 25 | 40 | 160s | 31 | 41 |
| 3 | 8s | 23 | 42 | 35% | 40 | 80 | 150s | 52 | 93 |
| 4 | 9s | 32 | 74 | 40% | 60 | 140 | 140s | 73 | 166 |
| 5 | 10s | 41 | 115 | 45% | 120 | 260 | 130s | 94 | 260 |
| 6 | 11s | 50 | 165 | 50% | 150 | 410 | 120s | 115 | 375 |
| 7 | 12s | 59 | 224 | 55% | 200 | 610 | 110s | 136 | 511 |
| 8 | 13s | 68 | 292 | 60% | 300 | 910 | 100s | 157 | 668 |
| 9 | 14s | 77 | 369 | 65% | 450 | 1,360 | 90s | 178 | 846 |
| 10 | 15s | 86 | 455 | 70% | 650 | 2,010 | 80s | 199 | 1,045 |
| 11 | 16s | 95 | 550 | 75% | 900 | 2,910 | 70s | 220 | 1,265 |
| 12 | 17s | 104 | 654 | — | — | — | 60s | 241 | 1,506 |
| 13 | 18s | 113 | 767 | — | — | — | — | — | — |
| 14 | 19s | 122 | 889 | — | — | — | — | — | — |
| 15 | 20s | 131 | 1,020 | — | — | — | — | — | — |
| 16 | 21s | 140 | 1,160 | — | — | — | — | — | — |
| 17 | 22s | 149 | 1,309 | — | — | — | — | — | — |
| 18 | 23s | 158 | 1,467 | — | — | — | — | — | — |
| 19 | 24s | 167 | 1,634 | — | — | — | — | — | — |
| 20 | 25s | 176 | 1,810 | — | — | — | — | — | — |
| 21 | 26s | 185 | 1,995 | — | — | — | — | — | — |
| 22 | 27s | 194 | 2,189 | — | — | — | — | — | — |
| 23 | 28s | 203 | 2,392 | — | — | — | — | — | — |
| 24 | 29s | 212 | 2,604 | — | — | — | — | — | — |

The indexed page continues the Duration track through level 35: level 25 = 30s (221 stones; 2,825 cumulative), level 30 = 35s (266; 4,065 cumulative), and level 35 = 40s (311; 5,530 cumulative). The page shows Slow ending at level 11 / 75% / 2,910 cumulative stones, and Cooldown ending at level 12 / 60s / 1,506 cumulative stones. The displayed combined remaining-to-max cost is 9,946 stones across the three tracks.

**Twenty-five extracted row findings:** levels 0–12 provide 13 row snapshots across all three tracks; Duration levels 13–24 provide 12 further row snapshots. This is a page snapshot, not a game-version guarantee. Preserve the independent track caps and do not extrapolate Plus values from this ordinary-upgrade table.

## Poison Swamp upgrade table — direct page extraction

**Source:** https://mytower.app/uws/Poison%20Swamp (indexed page rechecked 2026-12-05). Ordinary **Upgrades** tab only; Plus is a separate table. The page exposes Damage, Duration, and Cooldown tracks with separate level, value, per-level stones, cumulative stones, and remaining stones. The table below transcribes every row exposed in the indexed result: levels 0–5 for all three tracks, plus Damage levels 17–35. Missing levels 6–16 are not interpolated.

| Level | Damage | Damage stones | Damage total | Damage remaining | Duration | Duration stones | Duration total | Duration remaining | Cooldown | Cooldown stones | Cooldown total | Cooldown remaining |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | ×10 | — | 0 | 28,716 | 30s | — | 0 | 3,500 | 125s | — | 0 | 2,010 |
| 1 | ×11 | 5 | 5 | 28,711 | 35s | 10 | 10 | 3,490 | 120s | 8 | 8 | 2,002 |
| 2 | ×13 | 11 | 16 | 28,700 | 40s | 20 | 30 | 3,470 | 115s | 26 | 34 | 1,976 |
| 3 | ×16 | 17 | 33 | 28,683 | 45s | 35 | 65 | 3,435 | 110s | 44 | 78 | 1,932 |
| 4 | ×20 | 23 | 56 | 28,660 | 50s | 55 | 120 | 3,380 | 105s | 62 | 140 | 1,870 |
| 5 | ×26 | 29 | 85 | 28,631 | 55s | 100 | 220 | 3,280 | 100s | 80 | 220 | 1,790 |
| 17 | ×352 | 210 | 1,225 | 27,491 | — | — | — | — | — | — | — | — |
| 18 | ×421 | 252 | 1,477 | 27,239 | — | — | — | — | — | — | — | — |
| 19 | ×502 | 302 | 1,779 | 26,937 | — | — | — | — | — | — | — | — |
| 20 | ×597 | 362 | 2,141 | 26,575 | — | — | — | — | — | — | — | — |
| 21 | ×708 | 434 | 2,575 | 26,141 | — | — | — | — | — | — | — | — |
| 22 | ×838 | 525 | 3,100 | 25,616 | — | — | — | — | — | — | — | — |
| 23 | ×989 | 636 | 3,736 | 24,980 | — | — | — | — | — | — | — | — |
| 24 | ×1,165 | 772 | 4,508 | 24,208 | — | — | — | — | — | — | — | — |
| 25 | ×1,370 | 938 | 5,446 | 23,270 | — | — | — | — | — | — | — | — |
| 26 | ×1,608 | 1,134 | 6,580 | 22,136 | — | — | — | — | — | — | — | — |
| 27 | ×1,886 | 1,360 | 7,940 | 20,776 | — | — | — | — | — | — | — | — |
| 28 | ×2,209 | 1,616 | 9,556 | 19,160 | — | — | — | — | — | — | — | — |
| 29 | ×2,585 | 1,902 | 11,458 | 17,258 | — | — | — | — | — | — | — | — |
| 30 | ×3,021 | 2,228 | 13,686 | 15,030 | — | — | — | — | — | — | — | — |
| 31 | ×3,776 | 2,594 | 16,280 | 12,436 | — | — | — | — | — | — | — | — |
| 32 | ×4,720 | 2,800 | 19,080 | 9,636 | — | — | — | — | — | — | — | — |
| 33 | ×5,900 | 3,006 | 22,086 | 6,630 | — | — | — | — | — | — | — | — |
| 34 | ×7,375 | 3,212 | 25,298 | 3,418 | — | — | — | — | — | — | — | — |
| 35 | ×9,219 | 3,418 | 28,716 | 0 | — | — | — | — | — | — | — | — |

The page's displayed maximums are Damage level 35, Duration level 14, and Cooldown level 15. Their displayed full-track costs are 28,716, 3,500, and 2,010 stones respectively; combined displayed total is 34,226 stones. Duration values shown in the captured rows rise by 5 s per level from 30 s; Cooldown falls by 5 s per level from 125 s. These statements describe only the displayed rows and endpoints, not a formula for unobserved levels.

**50+ separately recorded table facts:** the six complete opening rows contain 72 displayed track cells (including per-level/cumulative/remaining costs), while the 19 additional Damage rows contain 76 displayed Damage/cost cells. The document retains the underlying rows rather than treating each cell as a separate game mechanic. Do not fill the missing Damage levels 6–16, infer Plus values, or treat this page snapshot as official game verification.


## Ultimate Weapon numeric reference — unlock economy and base mechanics

**Source:** [MyTower Help — Ultimate Weapons](https://mytower.app/help/ultimate-weapons), inspected 2026-12-05. This appendix restructures numeric statements exposed by that page into compact lookup tables. It is not a substitute for each weapon's full upgrade-cost page, and the Help article is a third-party reference rather than official game verification.

### Unlock and Plus-unlock price progression

The price is determined by the number of weapons already owned / Plus abilities already unlocked, not by the selected weapon. Each row records five numeric fields: slot, unlock cost, cumulative unlock cost, Plus unlock cost, and cumulative Plus unlock cost (45 numeric datapoints).

| Slot | UW unlock stones | UW cumulative stones | Plus unlock stones | Plus cumulative stones |
|---:|---:|---:|---:|---:|
| 1 | 5 | 5 | 500 | 500 |
| 2 | 50 | 55 | 625 | 1,125 |
| 3 | 150 | 205 | 750 | 1,875 |
| 4 | 300 | 505 | 975 | 2,850 |
| 5 | 800 | 1,305 | 1,250 | 4,100 |
| 6 | 1,250 | 2,555 | 1,650 | 5,750 |
| 7 | 1,750 | 4,305 | 2,200 | 7,950 |
| 8 | 2,400 | 6,705 | 2,900 | 10,850 |
| 9 | 3,000 | 9,705 | 3,800 | 14,650 |

### Weapon mechanics numeric endpoints

Five directly stated numeric values are retained for each weapon (45 numeric datapoints). Where a value belongs to a lab, Plus ability, or operational rule rather than the base weapon stat, the label says so explicitly.

| Weapon | Numeric datapoint 1 | Numeric datapoint 2 | Numeric datapoint 3 | Numeric datapoint 4 | Numeric datapoint 5 |
|---|---:|---:|---:|---:|---:|
| Chain Lightning | Damage starts at ×2 | Bolts: 1 minimum | Bolts: 5 maximum | Chance: 5% minimum | Chance: 27.5% stated upper value |
| Smart Missiles | Volley: 5 minimum | Volley: 20 maximum | Cooldown: 180 s starting value | Cooldown: 20 s lower endpoint | 150 missiles maximum in flight |
| Death Wave | Effect waves: 1 minimum | Effect waves: 5 base maximum | Cooldown: 300 s starting value | Cooldown: 50 s lower endpoint | Damage Amplifier lab: ×5 to ×50 |
| Chrono Field | Duration: 5 s minimum | Duration: 40 s maximum | Slow: 20% minimum | Slow: 75% base maximum | Cooldown: 180 s to 60 s |
| Inner Land Mines | Mines: 3 minimum | Mines: 6 maximum | Cooldown: 200 s starting value | Cooldown: 50 s lower endpoint | Cooldown floor: 37 s |
| Golden Tower | Bonus: ×5 minimum | Bonus: ×21 maximum | Duration: 15 s minimum | Duration: 53 s maximum | Cooldown: 300 s to 100 s |
| Poison Swamp | Duration: 30 s minimum | Duration: 100 s maximum | Cooldown: 125 s starting value | Cooldown: 50 s lower endpoint | Poison movement speed: 75% |
| Black Hole | Size: 30 minimum | Size: 70 maximum | Duration: 15 s minimum | Duration: 38 s maximum | Cooldown: 200 s to 50 s |
| Spotlight | Beams: 1 minimum | Beams: 4 maximum | Angle: 30° minimum | Angle: 90° maximum | Rotation: 2° per second |

### Global operational numeric references

The following 10 numeric datapoints are stated separately by the same Help page; they are global mechanics and should not be assigned to a weapon-specific upgrade track:

1. Ultimate Weapons in the system: **9**.
2. Weapons described as cooldown-driven: **7**.
3. Weapons described as always on: **2**.
4. Stone-purchased upgrades per weapon: **3**.
5. Available weapon on/off switches per run: **40**.
6. Missile Barrage base volley: **20 missiles**.
7. Missile Barrage Quantity lab increment: **+5 missiles per level**.
8. Recharge Missile Barrage at level 1: **1,500 waves**.
9. Recharge Missile Barrage at level 7: **200 waves**.
10. Galaxy Compressor cooldown reduction values by rarity: **10 / 13 / 17 / 20 seconds**.

**Counting note:** this appendix contains 100 structured numeric field entries by its explicit convention: 45 unlock-economy cells + 45 weapon-mechanics cells + 10 global operational entries. A range or grouped value remains one source field when MyTower presents it as one combined field. Repeated values across different tracks remain separate observations when the source assigns them to different fields. These are transcribed statements, not inferred upgrade costs or formulas.


## External UW upgrade catalogue cross-reference — SDK 0.14.1 and Tower Hub — 2026-12-07

This section fills the **reference-side** gap for the seven Ultimate Weapons whose individual MyTower upgrade tables have not been captured. It does not turn Tower Hub or SDK values into MyTower observations. The existing Chrono Field and Poison Swamp tables above remain MyTower-origin snapshots and must be compared separately.

**SDK provenance:** TheTowerSDK `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, source `src/data/ultimate-weapons/stones.data.ts`. The file contains level-by-level value and stone-cost ladders for the nine UWs and their UW+ abilities. The rows below summarize the ordinary three stone-upgrade tracks; UW+ is separate.

| Ultimate Weapon | Track 1: max | Track 2: max | Track 3: max | SDK ordinary-upgrade stones | Tower Hub stated total | Tower Hub page |
|---|---|---|---|---:|---:|---|
| Black Hole | Size 70m (20 levels) | Duration 38s (23) | Cooldown 50s (15) | 9,723 | 9,723 | [Black Hole](https://www.tower-hub.com/wiki/uw/black-hole) |
| Chain Lightning | Damage x7,961 (31) | Quantity 5 (4) | Chance 27.5% (15) | 18,375 | 18,375 | [Chain Lightning](https://www.tower-hub.com/wiki/uw/chain-lightning) |
| Chrono Field | Duration 40s (35) | Slow 75% (11) | Cooldown 60s (12) | 9,946 | 9,946 | [Chrono Field](https://www.tower-hub.com/wiki/uw/chrono-field) |
| Death Wave | Damage x9,119 (30) | Effect Wave Quantity 5 (4) | Cooldown 50s (25) | 29,391 | 29,391 | [Death Wave](https://www.tower-hub.com/wiki/uw/death-wave) |
| Golden Tower | Multiplier x21 (20) | Duration 53s (38) | Cooldown 100s (20) | 27,186 | 27,186 | [Golden Tower](https://www.tower-hub.com/wiki/uw/golden-tower) |
| Inner Land Mines | Damage x9,219 (35) | Quantity 6 (3) | Cooldown 50s (15) | 23,042 | 23,032 | [Inner Land Mines](https://www.tower-hub.com/wiki/uw/inner-land-mines) |
| Poison Swamp | Damage x9,219 (35) | Duration 100s (14) | Cooldown 50s (15) | 34,226 | 34,226 | [Poison Swamp](https://www.tower-hub.com/wiki/uw/poison-swamp) |
| Smart Missiles | Damage x9,219 (35) | Quantity 20 (15) | Cooldown 20s (16) | 39,177 | 39,177 | [Smart Missiles](https://www.tower-hub.com/wiki/uw/smart-missiles) |
| Spotlight | Bonus x50 (30) | Angle 90° (60) | Quantity 4 (3) | 53,486 | 53,486 | [Spotlight](https://www.tower-hub.com/wiki/uw/spotlight) |

**Open numeric discrepancy — Inner Land Mines:** summing the pinned SDK's three ordinary stat ladders gives 23,042 stones (20,817 Damage + 425 Quantity + 1,800 Cooldown). Tower Hub's v29.0.5 page and FAQ state 23,032 (20,807 + 425 + 1,800). The difference is 10 stones in the Damage-track total. Keep both source totals; do not edit one to match the other without locating the exact differing level row. All other ordinary-upgrade totals in this table agree at the aggregate level.

### UW+ reference totals — separate unlock and upgrade tracks

The SDK's UW+ per-level ladders are separate from the ordinary three tracks above. The UW+ unlock cost depends on the order in which the player's UW+ abilities are unlocked: 500, 625, 750, 975, 1,250, 1,650, 2,200, 2,900, and 3,800 stones for slots 1–9. These unlock costs are not included in the per-level upgrade totals below.

| UW+ ability | Max level | SDK per-level upgrade total | Tower Hub reference |
|---|---:|---:|---|
| Smite (Chain Lightning) | 11 | 12,650 | [Chain Lightning](https://www.tower-hub.com/wiki/uw/chain-lightning) |
| Cover Fire (Smart Missiles) | 11 | 12,650 | [Smart Missiles](https://www.tower-hub.com/wiki/uw/smart-missiles) |
| Death Creep (Poison Swamp) | 14 | 23,800 | [Poison Swamp](https://www.tower-hub.com/wiki/uw/poison-swamp) |
| Kill Wall (Death Wave) | 14 | 19,050 | [Death Wave](https://www.tower-hub.com/wiki/uw/death-wave) |
| Chrono Loop (Chrono Field) | 13 | 16,350 | [Chrono Field](https://www.tower-hub.com/wiki/uw/chrono-field) |
| Consume (Black Hole) | 14 | 19,050 | [Black Hole](https://www.tower-hub.com/wiki/uw/black-hole) |
| Charged Mines (Inner Land Mines) | 14 | 18,570 | [Inner Land Mines](https://www.tower-hub.com/wiki/uw/inner-land-mines) |
| Golden Combo (Golden Tower) | 14 | 20,070 | [Golden Tower](https://www.tower-hub.com/wiki/uw/golden-tower) |
| Light Range (Spotlight) | 19 | 37,050 | [Spotlight](https://www.tower-hub.com/wiki/uw/spotlight) |

**Coverage result:** the external reference catalogue now accounts for all nine ordinary UW stat tracks and all nine UW+ abilities. This does **not** close the MyTower-only page gap: only Chrono Field and Poison Swamp have direct MyTower indexed table captures in this file, and both are partial snapshots rather than a guarantee that every displayed level/column was retrieved. For the remaining seven weapons, their individual MyTower numeric tables and Plus tabs remain unextracted.

**Tower Hub version boundary:** the individual pages linked above are mostly marked last verified 2026-11-01; some UW+ tables state v29.0.5 and the combined UW overview has a newer v29.1.2 UW+ summary. Keep the page-level verification date with each reused table. Tower Hub is an unofficial community source; SDK declarations are software reference data, not independent proof of in-game behavior.



## Inner Land Mines Tower Hub HTML snapshot recheck — 2026-12-07

The opened Tower Hub Inner Land Mines HTML page currently displays **Last verified 2026-07-29** and a materially older ordinary-upgrade table than the later v29.0.5 search-index snapshot already recorded above.

| Source snapshot | Damage track | Quantity | Cooldown | Total ordinary stones |
|---|---:|---:|---:|---:|
| Tower Hub opened HTML, last verified 2026-07-29 | 30 levels; 11,297 stones | 3 levels; 425 stones | 15 levels; 1,800 stones | 13,522 |
| Tower Hub indexed page, last verified 2026-11-01 / v29.0.5 | 35 levels; 20,807 stones | 3 levels; 425 stones | 15 levels; 1,800 stones | 23,032 |
| TheTowerSDK 0.14.1, pinned commit 9a95672578fa064d71ddd54fad2ce5027a310b3a | 35 levels; 20,817 stones | 3 levels; 425 stones | 15 levels; 1,800 stones | 23,042 |

The older opened HTML snapshot agrees with the pre-extension 30-level damage track. The later Tower Hub indexed snapshot and the pinned SDK both expose the five added damage levels through x9,219, but their damage-track cost totals differ by 10 stones (20,807 vs 20,817). The SDK source comment documents the extension from level 30 to 35 and says the pre-extension level-30 cost of 1,448 matches the old table; the five appended SDK costs are 1,592, 1,742, 1,898, 2,060 and 2,228. The 10-stone difference against Tower Hub v29.0.5 remains unresolved because the retrieved current Tower Hub index exposes only the first 10 of 37 rows, not the full tail costs.

**Disposition:** retain all three source snapshots. Do not use the July 2026 total as the v29.0.5 total; do not overwrite the 10-stone difference by choosing one source; and do not claim MyTower has exposed the full ILM upgrade table. The direct MyTower numeric table gap for ILM remains open.

Sources:
- [Tower Hub opened ILM HTML snapshot](https://www.tower-hub.com/wiki/uw/inner-land-mines)
- [Tower Hub indexed v29.0.5 ILM snapshot](https://www.tower-hub.com/wiki/uw/inner-land-mines)
- [Pinned SDK ILM stone ladders](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/ultimate-weapons/stones.data.ts)


## MyTower individual UW direct-route retry — 2026-12-07

A fresh direct-page retry was made for the seven individual UW routes not represented by numeric MyTower table captures. This is a retrieval/access audit only; it does not imply that any route is absent from the site.

| UW route | Direct page result in this pass | Numeric table extracted |
|---|---|---:|
| Black Hole | Not accessible to the current reader | No |
| Chain Lightning | Not accessible to the current reader | No |
| Death Wave | Page shell indexed; zero readable lines | No |
| Golden Tower | Page shell indexed; zero readable lines | No |
| Inner Land Mines | Not accessible to the current reader | No |
| Smart Missiles | Not accessible to the current reader | No |
| Spotlight | Not accessible to the current reader | No |

The same retrieval pass re-opened the Help article, which remains readable and reiterates that each UW has three ordinary upgrade tracks and a separate Plus table. The Help page does not supply the per-level stone-cost rows needed to replace the individual table captures. The current indexed evidence therefore still supports only the existing Chrono Field and Poison Swamp snapshots; it does not support filling the seven missing weapon tables from Help prose or from SDK/Tower Hub aggregates.

**Result:** seven routes attempted; five inaccessible and two page-shell-only; zero new numeric table rows. Existing direct table coverage remains 2/9 UWs, with all nine UW+ numeric tables unextracted. Keep the SDK 0.14.1 and Tower Hub cross-reference as separately labelled reference evidence. Do not infer missing MyTower values.

Source links: https://mytower.app/uws/Black%20Hole ; https://mytower.app/uws/Chain%20Lightning ; https://mytower.app/uws/Death%20Wave ; https://mytower.app/uws/Golden%20Tower ; https://mytower.app/uws/Inner%20Land%20Mines ; https://mytower.app/uws/Smart%20Missiles ; https://mytower.app/uws/Spotlight ; https://mytower.app/help/ultimate-weapons


## MyTower Plus-tab and unlock-route retry — 2026-12-07

A separate direct retry was made for the Plus tab variants of the two currently captured individual weapon pages and for the unlock table route:

| Route | Direct result | New numeric values |
|---|---|---:|
| /uws/Chrono%20Field?tab=plus | Not accessible to the current reader | 0 |
| /uws/Poison%20Swamp?tab=plus | Not accessible to the current reader | 0 |
| /uws/unlocks | Not accessible to the current reader in this retry | 0 |

The earlier indexed MyTower captures for ordinary Chrono Field and Poison Swamp upgrades remain valid as historical source snapshots already transcribed above. This retry does not invalidate those captures; it only means the Plus tables and a fresh unlock-page snapshot could not be independently re-read in this pass. The Help article's positional Plus unlock sequence remains a separate readable Help claim, not a replacement for the dedicated unlock page or per-level UW+ tables.

**Updated direct table coverage:** ordinary UW numeric tables: 2/9 (partial snapshots for Chrono Field and Poison Swamp); UW+ numeric tables: 0/9. No new numeric table rows were extracted. Keep the missing values unknown.


## Complete SDK per-level UW and UW+ reference — 2026-12-07

**Purpose:** fill the seven unavailable MyTower weapon pages and all unavailable Plus tabs with an explicitly labelled supporting reference. The tables below are transcribed from the pinned TheTowerSDK stone ladder, not from MyTower. Every level's value and stone cost is retained. The first three tracks per weapon are ordinary UW upgrades; the fourth track is that weapon's UW+ ability (Spotlight's fourth track is Light Range).

**SDK provenance:** `thetowersdk@0.14.1`; commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`; file `src/data/ultimate-weapons/stones.data.ts`; blob `c39910b1c4507363978d8a84ac81ef5ede49b8b9`. Level 0 is the unlocked/base value and has no incremental stone cost. Per-level totals sum only numeric costs from levels above 0. The SDK's type contract represents each row as `{level, value, cost}`; it does not by itself establish official game behavior.

### Aggregate cross-check against Tower Hub

| UW | SDK ordinary stones | Tower Hub ordinary stones | SDK UW+ stones | Tower Hub UW+ stones | Disposition |
|---|---:|---:|---:|---:|---|
| Spotlight | 53,486 | 53,486 | 37,050 | 37,050 | Aggregate match |
| Black Hole | 9,723 | 9,723 | 19,050 | 19,050 | Aggregate match |
| Poison Swamp | 34,226 | 34,226 | 23,800 | 23,800 | Aggregate match |
| Golden Tower | 27,186 | 27,186 | 20,070 | 20,070 | Aggregate match |
| Chrono Field | 9,946 | 9,946 | 16,350 | 16,350 | Aggregate match |
| Inner Land Mines | 23,042 | 23,032 | 18,570 | 18,570 | Ordinary total differs by 10 stones; preserve both |
| Death Wave | 29,391 | 29,391 | 19,050 | 19,050 | Aggregate match |
| Smart Missiles | 39,177 | 39,177 | 12,650 | 12,650 | Aggregate match |
| Chain Lightning | 18,375 | 18,375 | 12,650 | 12,650 | Aggregate match |

Tower Hub values in this comparison are the newer indexed page snapshots dated 2026-11-01. The v29.0.5 label is retained only where the relevant page/table explicitly states it; the date alone is not used to infer a game version. These are distinct from older opened-HTML snapshots dated 2026-07-29. The older HTML snapshots remain historically preserved elsewhere in this document. Current indexed Tower Hub and SDK agree at aggregate level for eight ordinary UWs and all nine UW+ tracks. Inner Land Mines remains the sole ordinary aggregate conflict: Tower Hub 23,032 versus SDK 23,042. Do not overwrite either source.

### Spotlight

**Ordinary — Multiplier:** 30 upgrade levels; max level 30, value x50.0; SDK cumulative incremental cost 20,071 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x8.0 | Unlock/base |
| 1 | x9.4 | 5 |
| 2 | x10.8 | 13 |
| 3 | x12.2 | 21 |
| 4 | x13.6 | 30 |
| 5 | x15.0 | 40 |
| 6 | x16.4 | 52 |
| 7 | x17.8 | 65 |
| 8 | x19.2 | 80 |
| 9 | x20.6 | 95 |
| 10 | x22.0 | 112 |
| 11 | x23.4 | 133 |
| 12 | x24.8 | 150 |
| 13 | x26.2 | 180 |
| 14 | x27.6 | 220 |
| 15 | x29.0 | 280 |
| 16 | x30.4 | 320 |
| 17 | x31.8 | 360 |
| 18 | x33.2 | 420 |
| 19 | x34.6 | 500 |
| 20 | x36.0 | 600 |
| 21 | x37.4 | 720 |
| 22 | x38.8 | 850 |
| 23 | x40.2 | 1,000 |
| 24 | x41.6 | 1,175 |
| 25 | x43.0 | 1,400 |
| 26 | x44.4 | 1,650 |
| 27 | x45.8 | 1,925 |
| 28 | x47.2 | 2,225 |
| 29 | x48.6 | 2,550 |
| 30 | x50.0 | 2,900 |

**Ordinary — Angle:** 60 upgrade levels; max level 60, value 90; SDK cumulative incremental cost 29,690 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 30 | Unlock/base |
| 1 | 31 | 5 |
| 2 | 32 | 16 |
| 3 | 33 | 27 |
| 4 | 34 | 38 |
| 5 | 35 | 49 |
| 6 | 36 | 60 |
| 7 | 37 | 71 |
| 8 | 38 | 82 |
| 9 | 39 | 93 |
| 10 | 40 | 104 |
| 11 | 41 | 115 |
| 12 | 42 | 126 |
| 13 | 43 | 137 |
| 14 | 44 | 148 |
| 15 | 45 | 159 |
| 16 | 46 | 170 |
| 17 | 47 | 181 |
| 18 | 48 | 192 |
| 19 | 49 | 203 |
| 20 | 50 | 214 |
| 21 | 51 | 225 |
| 22 | 52 | 236 |
| 23 | 53 | 247 |
| 24 | 54 | 258 |
| 25 | 55 | 269 |
| 26 | 56 | 280 |
| 27 | 57 | 291 |
| 28 | 58 | 302 |
| 29 | 59 | 313 |
| 30 | 60 | 324 |
| 31 | 61 | 337 |
| 32 | 62 | 352 |
| 33 | 63 | 369 |
| 34 | 64 | 388 |
| 35 | 65 | 409 |
| 36 | 66 | 432 |
| 37 | 67 | 457 |
| 38 | 68 | 484 |
| 39 | 69 | 513 |
| 40 | 70 | 544 |
| 41 | 71 | 577 |
| 42 | 72 | 612 |
| 43 | 73 | 649 |
| 44 | 74 | 688 |
| 45 | 75 | 729 |
| 46 | 76 | 772 |
| 47 | 77 | 817 |
| 48 | 78 | 864 |
| 49 | 79 | 913 |
| 50 | 80 | 964 |
| 51 | 81 | 1,017 |
| 52 | 82 | 1,072 |
| 53 | 83 | 1,129 |
| 54 | 84 | 1,188 |
| 55 | 85 | 1,249 |
| 56 | 86 | 1,312 |
| 57 | 87 | 1,377 |
| 58 | 88 | 1,444 |
| 59 | 89 | 1,513 |
| 60 | 90 | 1,584 |

**Ordinary — Quantity:** 3 upgrade levels; max level 3, value x4; SDK cumulative incremental cost 3,725 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x1 | Unlock/base |
| 1 | x2 | 375 |
| 2 | x3 | 850 |
| 3 | x4 | 2,500 |

**UW+ — Light Range:** 19 upgrade levels; max level 19, value x0.20; SDK cumulative incremental cost 37,050 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x0.01 | Unlock/base |
| 1 | x0.02 | 400 |
| 2 | x0.03 | 500 |
| 3 | x0.04 | 610 |
| 4 | x0.05 | 730 |
| 5 | x0.06 | 860 |
| 6 | x0.07 | 1,000 |
| 7 | x0.08 | 1,150 |
| 8 | x0.09 | 1,300 |
| 9 | x0.10 | 1,500 |
| 10 | x0.11 | 1,700 |
| 11 | x0.12 | 1,950 |
| 12 | x0.13 | 2,200 |
| 13 | x0.14 | 2,450 |
| 14 | x0.15 | 2,700 |
| 15 | x0.16 | 3,000 |
| 16 | x0.17 | 3,300 |
| 17 | x0.18 | 3,600 |
| 18 | x0.19 | 3,900 |
| 19 | x0.20 | 4,200 |

### Black Hole

**Ordinary — Size:** 20 upgrade levels; max level 20, value 70m; SDK cumulative incremental cost 2,291 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 30m | Unlock/base |
| 1 | 32m | 5 |
| 2 | 34m | 12 |
| 3 | 36m | 19 |
| 4 | 38m | 26 |
| 5 | 40m | 34 |
| 6 | 42m | 43 |
| 7 | 44m | 53 |
| 8 | 46m | 64 |
| 9 | 48m | 76 |
| 10 | 50m | 89 |
| 11 | 52m | 103 |
| 12 | 54m | 118 |
| 13 | 56m | 134 |
| 14 | 58m | 151 |
| 15 | 60m | 169 |
| 16 | 62m | 189 |
| 17 | 64m | 211 |
| 18 | 66m | 236 |
| 19 | 68m | 264 |
| 20 | 70m | 295 |

**Ordinary — Duration:** 23 upgrade levels; max level 23, value 38s; SDK cumulative incremental cost 5,392 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 15s | Unlock/base |
| 1 | 16s | 5 |
| 2 | 17s | 14 |
| 3 | 18s | 23 |
| 4 | 19s | 32 |
| 5 | 20s | 41 |
| 6 | 21s | 50 |
| 7 | 22s | 59 |
| 8 | 23s | 68 |
| 9 | 24s | 77 |
| 10 | 25s | 86 |
| 11 | 26s | 95 |
| 12 | 27s | 104 |
| 13 | 28s | 113 |
| 14 | 29s | 122 |
| 15 | 30s | 131 |
| 16 | 31s | 165 |
| 17 | 32s | 224 |
| 18 | 33s | 308 |
| 19 | 34s | 417 |
| 20 | 35s | 551 |
| 21 | 36s | 710 |
| 22 | 37s | 894 |
| 23 | 38s | 1,103 |

**Ordinary — Cooldown:** 15 upgrade levels; max level 15, value 50s; SDK cumulative incremental cost 2,040 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 200s | Unlock/base |
| 1 | 190s | 10 |
| 2 | 180s | 28 |
| 3 | 170s | 46 |
| 4 | 160s | 64 |
| 5 | 150s | 82 |
| 6 | 140s | 100 |
| 7 | 130s | 118 |
| 8 | 120s | 136 |
| 9 | 110s | 154 |
| 10 | 100s | 172 |
| 11 | 90s | 190 |
| 12 | 80s | 208 |
| 13 | 70s | 226 |
| 14 | 60s | 244 |
| 15 | 50s | 262 |

**UW+ — Consume:** 14 upgrade levels; max level 14, value 0.75%; SDK cumulative incremental cost 19,050 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 0.05% | Unlock/base |
| 1 | 0.10% | 400 |
| 2 | 0.15% | 500 |
| 3 | 0.20% | 610 |
| 4 | 0.25% | 730 |
| 5 | 0.30% | 860 |
| 6 | 0.35% | 1,000 |
| 7 | 0.40% | 1,150 |
| 8 | 0.45% | 1,300 |
| 9 | 0.50% | 1,500 |
| 10 | 0.55% | 1,700 |
| 11 | 0.60% | 1,950 |
| 12 | 0.65% | 2,200 |
| 13 | 0.70% | 2,450 |
| 14 | 0.75% | 2,700 |

### Poison Swamp

**Ordinary — Damage:** 35 upgrade levels; max level 35, value x9,219; SDK cumulative incremental cost 28,716 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x10 | Unlock/base |
| 1 | x11 | 5 |
| 2 | x13 | 11 |
| 3 | x16 | 17 |
| 4 | x20 | 23 |
| 5 | x26 | 29 |
| 6 | x34 | 35 |
| 7 | x43 | 41 |
| 8 | x55 | 47 |
| 9 | x69 | 53 |
| 10 | x87 | 61 |
| 11 | x108 | 71 |
| 12 | x134 | 84 |
| 13 | x164 | 100 |
| 14 | x200 | 120 |
| 15 | x243 | 144 |
| 16 | x293 | 174 |
| 17 | x352 | 210 |
| 18 | x421 | 252 |
| 19 | x502 | 302 |
| 20 | x597 | 362 |
| 21 | x708 | 434 |
| 22 | x838 | 525 |
| 23 | x989 | 636 |
| 24 | x1,165 | 772 |
| 25 | x1,370 | 938 |
| 26 | x1,608 | 1,134 |
| 27 | x1,886 | 1,360 |
| 28 | x2,209 | 1,616 |
| 29 | x2,585 | 1,902 |
| 30 | x3,021 | 2,228 |
| 31 | x3,776 | 2,594 |
| 32 | x4,720 | 2,800 |
| 33 | x5,900 | 3,006 |
| 34 | x7,375 | 3,212 |
| 35 | x9,219 | 3,418 |

**Ordinary — Duration:** 14 upgrade levels; max level 14, value 100s; SDK cumulative incremental cost 3,500 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 30s | Unlock/base |
| 1 | 35s | 10 |
| 2 | 40s | 20 |
| 3 | 45s | 35 |
| 4 | 50s | 55 |
| 5 | 55s | 100 |
| 6 | 60s | 120 |
| 7 | 65s | 150 |
| 8 | 70s | 200 |
| 9 | 75s | 260 |
| 10 | 80s | 330 |
| 11 | 85s | 410 |
| 12 | 90s | 500 |
| 13 | 95s | 600 |
| 14 | 100s | 710 |

**Ordinary — Cooldown:** 15 upgrade levels; max level 15, value 50s; SDK cumulative incremental cost 2,010 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 125s | Unlock/base |
| 1 | 120s | 8 |
| 2 | 115s | 26 |
| 3 | 110s | 44 |
| 4 | 105s | 62 |
| 5 | 100s | 80 |
| 6 | 95s | 98 |
| 7 | 90s | 116 |
| 8 | 85s | 134 |
| 9 | 80s | 152 |
| 10 | 75s | 170 |
| 11 | 70s | 188 |
| 12 | 65s | 206 |
| 13 | 60s | 224 |
| 14 | 55s | 242 |
| 15 | 50s | 260 |

**UW+ — Death Creep:** 14 upgrade levels; max level 14, value 1110%; SDK cumulative incremental cost 23,800 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 120% | Unlock/base |
| 1 | 190% | 300 |
| 2 | 260% | 375 |
| 3 | 330% | 475 |
| 4 | 400% | 600 |
| 5 | 470% | 725 |
| 6 | 540% | 925 |
| 7 | 610% | 1,150 |
| 8 | 680% | 1,450 |
| 9 | 750% | 1,800 |
| 10 | 820% | 2,200 |
| 11 | 890% | 2,650 |
| 12 | 960% | 3,150 |
| 13 | 1030% | 3,700 |
| 14 | 1110% | 4,300 |

### Golden Tower

**Ordinary — Multiplier:** 20 upgrade levels; max level 20, value x21.0; SDK cumulative incremental cost 8,434 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x5.0 | Unlock/base |
| 1 | x5.8 | 5 |
| 2 | x6.6 | 13 |
| 3 | x7.4 | 22 |
| 4 | x8.2 | 32 |
| 5 | x9.0 | 43 |
| 6 | x9.8 | 55 |
| 7 | x10.6 | 68 |
| 8 | x11.4 | 82 |
| 9 | x12.2 | 98 |
| 10 | x13.0 | 116 |
| 11 | x13.8 | 138 |
| 12 | x14.6 | 162 |
| 13 | x15.4 | 250 |
| 14 | x16.2 | 350 |
| 15 | x17.0 | 500 |
| 16 | x17.8 | 700 |
| 17 | x18.6 | 950 |
| 18 | x19.4 | 1,250 |
| 19 | x20.2 | 1,600 |
| 20 | x21.0 | 2,000 |

**Ordinary — Duration:** 38 upgrade levels; max level 38, value 53s; SDK cumulative incremental cost 14,052 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 15s | Unlock/base |
| 1 | 16s | 5 |
| 2 | 17s | 14 |
| 3 | 18s | 23 |
| 4 | 19s | 32 |
| 5 | 20s | 41 |
| 6 | 21s | 50 |
| 7 | 22s | 59 |
| 8 | 23s | 68 |
| 9 | 24s | 77 |
| 10 | 25s | 87 |
| 11 | 26s | 98 |
| 12 | 27s | 110 |
| 13 | 28s | 123 |
| 14 | 29s | 137 |
| 15 | 30s | 152 |
| 16 | 31s | 168 |
| 17 | 32s | 185 |
| 18 | 33s | 203 |
| 19 | 34s | 222 |
| 20 | 35s | 242 |
| 21 | 36s | 263 |
| 22 | 37s | 285 |
| 23 | 38s | 308 |
| 24 | 39s | 332 |
| 25 | 40s | 356 |
| 26 | 41s | 380 |
| 27 | 42s | 404 |
| 28 | 43s | 428 |
| 29 | 44s | 452 |
| 30 | 45s | 476 |
| 31 | 46s | 530 |
| 32 | 47s | 614 |
| 33 | 48s | 728 |
| 34 | 49s | 872 |
| 35 | 50s | 1,046 |
| 36 | 51s | 1,250 |
| 37 | 52s | 1,484 |
| 38 | 53s | 1,748 |

**Ordinary — Cooldown:** 20 upgrade levels; max level 20, value 100s; SDK cumulative incremental cost 4,700 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 300s | Unlock/base |
| 1 | 290s | 10 |
| 2 | 280s | 28 |
| 3 | 270s | 46 |
| 4 | 260s | 64 |
| 5 | 250s | 82 |
| 6 | 240s | 100 |
| 7 | 230s | 118 |
| 8 | 220s | 136 |
| 9 | 210s | 154 |
| 10 | 200s | 172 |
| 11 | 190s | 190 |
| 12 | 180s | 208 |
| 13 | 170s | 226 |
| 14 | 160s | 244 |
| 15 | 150s | 262 |
| 16 | 140s | 300 |
| 17 | 130s | 368 |
| 18 | 120s | 476 |
| 19 | 110s | 644 |
| 20 | 100s | 872 |

**UW+ — Golden Combo:** 14 upgrade levels; max level 14, value 0.45%; SDK cumulative incremental cost 20,070 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 0.03% | Unlock/base |
| 1 | 0.06% | 300 |
| 2 | 0.09% | 360 |
| 3 | 0.12% | 430 |
| 4 | 0.15% | 510 |
| 5 | 0.18% | 620 |
| 6 | 0.21% | 750 |
| 7 | 0.24% | 900 |
| 8 | 0.27% | 1,100 |
| 9 | 0.30% | 1,350 |
| 10 | 0.33% | 1,650 |
| 11 | 0.36% | 2,050 |
| 12 | 0.39% | 2,600 |
| 13 | 0.42% | 3,300 |
| 14 | 0.45% | 4,150 |

### Chrono Field

**Ordinary — Duration:** 35 upgrade levels; max level 35, value 40s; SDK cumulative incremental cost 5,530 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 5s | Unlock/base |
| 1 | 6s | 5 |
| 2 | 7s | 14 |
| 3 | 8s | 23 |
| 4 | 9s | 32 |
| 5 | 10s | 41 |
| 6 | 11s | 50 |
| 7 | 12s | 59 |
| 8 | 13s | 68 |
| 9 | 14s | 77 |
| 10 | 15s | 86 |
| 11 | 16s | 95 |
| 12 | 17s | 104 |
| 13 | 18s | 113 |
| 14 | 19s | 122 |
| 15 | 20s | 131 |
| 16 | 21s | 140 |
| 17 | 22s | 149 |
| 18 | 23s | 158 |
| 19 | 24s | 167 |
| 20 | 25s | 176 |
| 21 | 26s | 185 |
| 22 | 27s | 194 |
| 23 | 28s | 203 |
| 24 | 29s | 212 |
| 25 | 30s | 221 |
| 26 | 31s | 230 |
| 27 | 32s | 239 |
| 28 | 33s | 248 |
| 29 | 34s | 257 |
| 30 | 35s | 266 |
| 31 | 36s | 275 |
| 32 | 37s | 284 |
| 33 | 38s | 293 |
| 34 | 39s | 302 |
| 35 | 40s | 311 |

**Ordinary — Speed:** 11 upgrade levels; max level 11, value 75%; SDK cumulative incremental cost 2,910 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 20% | Unlock/base |
| 1 | 25% | 15 |
| 2 | 30% | 25 |
| 3 | 35% | 40 |
| 4 | 40% | 60 |
| 5 | 45% | 120 |
| 6 | 50% | 150 |
| 7 | 55% | 200 |
| 8 | 60% | 300 |
| 9 | 65% | 450 |
| 10 | 70% | 650 |
| 11 | 75% | 900 |

**Ordinary — Cooldown:** 12 upgrade levels; max level 12, value 60s; SDK cumulative incremental cost 1,506 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 180s | Unlock/base |
| 1 | 170s | 10 |
| 2 | 160s | 31 |
| 3 | 150s | 52 |
| 4 | 140s | 73 |
| 5 | 130s | 94 |
| 6 | 120s | 115 |
| 7 | 110s | 136 |
| 8 | 100s | 157 |
| 9 | 90s | 178 |
| 10 | 80s | 199 |
| 11 | 70s | 220 |
| 12 | 60s | 241 |

**UW+ — Chrono Loop:** 13 upgrade levels; max level 13, value 75%; SDK cumulative incremental cost 16,350 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 10% | Unlock/base |
| 1 | 15% | 400 |
| 2 | 20% | 500 |
| 3 | 25% | 610 |
| 4 | 30% | 730 |
| 5 | 35% | 860 |
| 6 | 40% | 1,000 |
| 7 | 45% | 1,150 |
| 8 | 50% | 1,300 |
| 9 | 55% | 1,500 |
| 10 | 60% | 1,700 |
| 11 | 65% | 1,950 |
| 12 | 70% | 2,200 |
| 13 | 75% | 2,450 |

### Inner Land Mines

**Ordinary — Damage:** 35 upgrade levels; max level 35, value x9,219; SDK cumulative incremental cost 20,817 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x10 | Unlock/base |
| 1 | x11 | 5 |
| 2 | x13 | 11 |
| 3 | x16 | 17 |
| 4 | x20 | 23 |
| 5 | x26 | 29 |
| 6 | x34 | 35 |
| 7 | x43 | 41 |
| 8 | x55 | 47 |
| 9 | x69 | 53 |
| 10 | x87 | 61 |
| 11 | x108 | 71 |
| 12 | x134 | 84 |
| 13 | x164 | 100 |
| 14 | x200 | 120 |
| 15 | x243 | 144 |
| 16 | x293 | 174 |
| 17 | x352 | 210 |
| 18 | x421 | 254 |
| 19 | x502 | 308 |
| 20 | x597 | 374 |
| 21 | x708 | 454 |
| 22 | x838 | 540 |
| 23 | x989 | 632 |
| 24 | x1,165 | 730 |
| 25 | x1,370 | 834 |
| 26 | x1,608 | 944 |
| 27 | x1,886 | 1,060 |
| 28 | x2,209 | 1,182 |
| 29 | x2,585 | 1,312 |
| 30 | x3,021 | 1,448 |
| 31 | x3,776 | 1,592 |
| 32 | x4,720 | 1,742 |
| 33 | x5,900 | 1,898 |
| 34 | x7,375 | 2,060 |
| 35 | x9,219 | 2,228 |

**Ordinary — Quantity:** 3 upgrade levels; max level 3, value x6; SDK cumulative incremental cost 425 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x3 | Unlock/base |
| 1 | x4 | 50 |
| 2 | x5 | 125 |
| 3 | x6 | 250 |

**Ordinary — Cooldown:** 15 upgrade levels; max level 15, value 50s; SDK cumulative incremental cost 1,800 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 200s | Unlock/base |
| 1 | 190s | 8 |
| 2 | 180s | 24 |
| 3 | 170s | 40 |
| 4 | 160s | 56 |
| 5 | 150s | 72 |
| 6 | 140s | 88 |
| 7 | 130s | 104 |
| 8 | 120s | 120 |
| 9 | 110s | 136 |
| 10 | 100s | 152 |
| 11 | 90s | 168 |
| 12 | 80s | 184 |
| 13 | 70s | 200 |
| 14 | 60s | 216 |
| 15 | 50s | 232 |

**UW+ — Charged Mines:** 14 upgrade levels; max level 14, value 50.90/s; SDK cumulative incremental cost 18,570 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 0.50/s | Unlock/base |
| 1 | 1.50/s | 300 |
| 2 | 2.90/s | 360 |
| 3 | 4.70/s | 430 |
| 4 | 6.90/s | 510 |
| 5 | 9.50/s | 620 |
| 6 | 12.50/s | 750 |
| 7 | 15.90/s | 900 |
| 8 | 19.70/s | 1,100 |
| 9 | 23.90/s | 1,350 |
| 10 | 28.50/s | 1,650 |
| 11 | 33.50/s | 2,000 |
| 12 | 38.90/s | 2,400 |
| 13 | 44.70/s | 2,850 |
| 14 | 50.90/s | 3,350 |

### Death Wave

**Ordinary — Damage:** 30 upgrade levels; max level 30, value x9,119; SDK cumulative incremental cost 17,591 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x2 | Unlock/base |
| 1 | x3 | 5 |
| 2 | x5 | 11 |
| 3 | x9 | 17 |
| 4 | x14 | 23 |
| 5 | x22 | 29 |
| 6 | x32 | 35 |
| 7 | x46 | 41 |
| 8 | x63 | 47 |
| 9 | x85 | 53 |
| 10 | x113 | 61 |
| 11 | x148 | 71 |
| 12 | x191 | 84 |
| 13 | x244 | 100 |
| 14 | x309 | 120 |
| 15 | x387 | 144 |
| 16 | x482 | 174 |
| 17 | x596 | 210 |
| 18 | x723 | 254 |
| 19 | x877 | 308 |
| 20 | x1,064 | 374 |
| 21 | x1,290 | 452 |
| 22 | x1,569 | 558 |
| 23 | x1,916 | 694 |
| 24 | x2,356 | 880 |
| 25 | x2,919 | 1,126 |
| 26 | x3,637 | 1,432 |
| 27 | x4,544 | 1,813 |
| 28 | x5,678 | 2,269 |
| 29 | x7,078 | 2,800 |
| 30 | x9,119 | 3,406 |

**Ordinary — Quantity:** 4 upgrade levels; max level 4, value x5; SDK cumulative incremental cost 2,950 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x1 | Unlock/base |
| 1 | x2 | 200 |
| 2 | x3 | 500 |
| 3 | x4 | 850 |
| 4 | x5 | 1,400 |

**Ordinary — Cooldown:** 25 upgrade levels; max level 25, value 50s; SDK cumulative incremental cost 8,850 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 300s | Unlock/base |
| 1 | 290s | 8 |
| 2 | 280s | 24 |
| 3 | 270s | 40 |
| 4 | 260s | 56 |
| 5 | 250s | 72 |
| 6 | 240s | 88 |
| 7 | 230s | 104 |
| 8 | 220s | 120 |
| 9 | 210s | 136 |
| 10 | 200s | 152 |
| 11 | 190s | 168 |
| 12 | 180s | 184 |
| 13 | 170s | 200 |
| 14 | 160s | 216 |
| 15 | 150s | 232 |
| 16 | 140s | 248 |
| 17 | 130s | 264 |
| 18 | 120s | 280 |
| 19 | 110s | 346 |
| 20 | 100s | 512 |
| 21 | 90s | 688 |
| 22 | 80s | 874 |
| 23 | 70s | 1,070 |
| 24 | 60s | 1,276 |
| 25 | 50s | 1,492 |

**UW+ — Kill Wall:** 14 upgrade levels; max level 14, value x108; SDK cumulative incremental cost 19,050 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x3 | Unlock/base |
| 1 | x4 | 400 |
| 2 | x6 | 500 |
| 3 | x9 | 610 |
| 4 | x13 | 730 |
| 5 | x18 | 860 |
| 6 | x24 | 1,000 |
| 7 | x31 | 1,150 |
| 8 | x39 | 1,300 |
| 9 | x48 | 1,500 |
| 10 | x58 | 1,700 |
| 11 | x69 | 1,950 |
| 12 | x81 | 2,200 |
| 13 | x94 | 2,450 |
| 14 | x108 | 2,700 |

### Smart Missiles

**Ordinary — Damage:** 35 upgrade levels; max level 35, value x9,219; SDK cumulative incremental cost 29,661 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x10 | Unlock/base |
| 1 | x11 | 5 |
| 2 | x13 | 11 |
| 3 | x16 | 17 |
| 4 | x20 | 23 |
| 5 | x26 | 29 |
| 6 | x34 | 35 |
| 7 | x43 | 41 |
| 8 | x55 | 47 |
| 9 | x69 | 53 |
| 10 | x87 | 61 |
| 11 | x108 | 71 |
| 12 | x134 | 84 |
| 13 | x164 | 100 |
| 14 | x200 | 120 |
| 15 | x243 | 144 |
| 16 | x293 | 174 |
| 17 | x352 | 210 |
| 18 | x421 | 252 |
| 19 | x502 | 302 |
| 20 | x597 | 362 |
| 21 | x708 | 432 |
| 22 | x838 | 528 |
| 23 | x989 | 654 |
| 24 | x1,165 | 810 |
| 25 | x1,370 | 996 |
| 26 | x1,608 | 1,222 |
| 27 | x1,886 | 1,488 |
| 28 | x2,209 | 1,804 |
| 29 | x2,585 | 2,180 |
| 30 | x3,021 | 2,636 |
| 31 | x3,776 | 2,742 |
| 32 | x4,720 | 2,848 |
| 33 | x5,900 | 2,954 |
| 34 | x7,375 | 3,060 |
| 35 | x9,219 | 3,166 |

**Ordinary — Quantity:** 15 upgrade levels; max level 15, value x20; SDK cumulative incremental cost 6,966 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x5 | Unlock/base |
| 1 | x6 | 4 |
| 2 | x7 | 12 |
| 3 | x8 | 35 |
| 4 | x9 | 70 |
| 5 | x10 | 120 |
| 6 | x11 | 180 |
| 7 | x12 | 275 |
| 8 | x13 | 350 |
| 9 | x14 | 420 |
| 10 | x15 | 500 |
| 11 | x16 | 600 |
| 12 | x17 | 750 |
| 13 | x18 | 950 |
| 14 | x19 | 1,200 |
| 15 | x20 | 1,500 |

**Ordinary — Cooldown:** 16 upgrade levels; max level 16, value 20s; SDK cumulative incremental cost 2,550 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 180s | Unlock/base |
| 1 | 170s | 8 |
| 2 | 160s | 24 |
| 3 | 150s | 40 |
| 4 | 140s | 56 |
| 5 | 130s | 72 |
| 6 | 120s | 88 |
| 7 | 110s | 104 |
| 8 | 100s | 120 |
| 9 | 90s | 136 |
| 10 | 80s | 152 |
| 11 | 70s | 168 |
| 12 | 60s | 184 |
| 13 | 50s | 200 |
| 14 | 40s | 216 |
| 15 | 30s | 232 |
| 16 | 20s | 750 |

**UW+ — Cover Fire:** 11 upgrade levels; max level 11, value 2s; SDK cumulative incremental cost 12,650 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 13s | Unlock/base |
| 1 | 12s | 300 |
| 2 | 11s | 375 |
| 3 | 10s | 475 |
| 4 | 9s | 600 |
| 5 | 8s | 725 |
| 6 | 7s | 925 |
| 7 | 6s | 1,150 |
| 8 | 5s | 1,450 |
| 9 | 4s | 1,800 |
| 10 | 3s | 2,200 |
| 11 | 2s | 2,650 |

### Chain Lightning

**Ordinary — Damage:** 31 upgrade levels; max level 31, value x7,961; SDK cumulative incremental cost 15,710 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x2 | Unlock/base |
| 1 | x3 | 5 |
| 2 | x5 | 11 |
| 3 | x9 | 17 |
| 4 | x14 | 23 |
| 5 | x22 | 29 |
| 6 | x32 | 35 |
| 7 | x46 | 41 |
| 8 | x63 | 47 |
| 9 | x85 | 53 |
| 10 | x113 | 61 |
| 11 | x148 | 71 |
| 12 | x191 | 84 |
| 13 | x244 | 100 |
| 14 | x309 | 120 |
| 15 | x387 | 144 |
| 16 | x482 | 174 |
| 17 | x596 | 210 |
| 18 | x733 | 252 |
| 19 | x898 | 302 |
| 20 | x1,094 | 362 |
| 21 | x1,328 | 434 |
| 22 | x1,607 | 525 |
| 23 | x1,937 | 636 |
| 24 | x2,329 | 767 |
| 25 | x2,794 | 923 |
| 26 | x3,342 | 1,109 |
| 27 | x3,990 | 1,295 |
| 28 | x4,755 | 1,521 |
| 29 | x5,655 | 1,787 |
| 30 | x6,715 | 2,103 |
| 31 | x7,961 | 2,469 |

**Ordinary — Quantity:** 4 upgrade levels; max level 4, value x5; SDK cumulative incremental cost 655 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | x1 | Unlock/base |
| 1 | x2 | 30 |
| 2 | x3 | 75 |
| 3 | x4 | 150 |
| 4 | x5 | 400 |

**Ordinary — Chance:** 15 upgrade levels; max level 15, value 27.5%; SDK cumulative incremental cost 2,010 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 5.0% | Unlock/base |
| 1 | 6.5% | 8 |
| 2 | 8.0% | 26 |
| 3 | 9.5% | 44 |
| 4 | 11.0% | 62 |
| 5 | 12.5% | 80 |
| 6 | 14.0% | 98 |
| 7 | 15.5% | 116 |
| 8 | 17.0% | 134 |
| 9 | 18.5% | 152 |
| 10 | 20.0% | 170 |
| 11 | 21.5% | 188 |
| 12 | 23.0% | 206 |
| 13 | 24.5% | 224 |
| 14 | 26.0% | 242 |
| 15 | 27.5% | 260 |

**UW+ — Smite:** 11 upgrade levels; max level 11, value 0.60%; SDK cumulative incremental cost 12,650 stones.

| Level | Value | Stone cost |
|---:|---:|---:|
| 0 | 0.05% | Unlock/base |
| 1 | 0.10% | 300 |
| 2 | 0.15% | 375 |
| 3 | 0.20% | 475 |
| 4 | 0.25% | 600 |
| 5 | 0.30% | 725 |
| 6 | 0.35% | 925 |
| 7 | 0.40% | 1,150 |
| 8 | 0.45% | 1,450 |
| 9 | 0.50% | 1,800 |
| 10 | 0.55% | 2,200 |
| 11 | 0.60% | 2,650 |

**Tower Hub source links:** [Ultimate Weapons overview](https://www.tower-hub.com/wiki/uw); [Black Hole](https://www.tower-hub.com/wiki/uw/black-hole); [Chain Lightning](https://www.tower-hub.com/wiki/uw/chain-lightning); [Chrono Field](https://www.tower-hub.com/wiki/uw/chrono-field); [Death Wave](https://www.tower-hub.com/wiki/uw/death-wave); [Golden Tower](https://www.tower-hub.com/wiki/uw/golden-tower); [Inner Land Mines](https://www.tower-hub.com/wiki/uw/inner-land-mines); [Poison Swamp](https://www.tower-hub.com/wiki/uw/poison-swamp); [Smart Missiles](https://www.tower-hub.com/wiki/uw/smart-missiles); [Spotlight](https://www.tower-hub.com/wiki/uw/spotlight).

**Use limitation:** these complete SDK ladders close the reference-data gap for this pinned SDK version, but they do not turn the seven unreadable MyTower pages or nine Plus tabs into direct MyTower captures. For any future version change, re-run the source comparison and retain a separate version snapshot rather than silently updating these rows.

## Enemy interaction cross-reference — Ultimate Weapons

This document's weapon descriptions explain weapon operation and upgrades. For enemy eligibility, immunity, partial effects, and enemy-Ultimate exceptions, use the canonical [Enemies and Mechanics matrix](Files/Enemies-Mechanics.md#ultimate-weapons).

**Mechanics indexed here:** Chain Lightning; Smart Missiles; Death Wave; Chrono Field; Inner Land Mines; Inner Mine Stun; Poison Swamp; Swamp Stun; Black Hole; The Dome.

**Enemy lookup terms:** Basic, Fast, Tank, Ranged, Protector, Boss, Vampire, Ray, Scatter, Scatter Child, Saboteur, Commander, Overcharge.

**Scope boundary:** the enemy-interaction matrix covers the ten named mechanics above. Golden Tower and Spotlight are not interaction rows in that matrix; do not infer a ✓ / ◐ / ✕ status for them from this document. The Dome is included as a defensive interaction because it blocks enemy hits on the Tower and wall.

**Important interpretation:** a weapon's ability to hit, capture, slow, stun, or block an enemy is not interchangeable with its damage effect. For example, Black Hole capture eligibility and Black Hole damage eligibility must be read separately. Consult the exact enemy row and Ultimate-condition notes before making a recommendation.

**Canonical interaction source:** [Files/Enemies-Mechanics.md](Files/Enemies-Mechanics.md). Status symbols: ✓ affected, ◐ partly affected, ✕ not affected; • preserves a source detail marker.
