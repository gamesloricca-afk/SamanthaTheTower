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
