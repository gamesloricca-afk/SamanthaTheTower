# MyTower.app — Vault

**Inspection date:** 2026-12-05  
**Coverage:** Representative Vault nodes surfaced through indexed pages; not a complete Vault catalogue.

## Page structure

Individual Vault nodes use the route family `/vault/{node-name}`. Pages expose current progress, Hide maxed, Use current progress, Table / Graph, and key cost columns. Depending on the node, tables show Level, Value, Cost, Total, and Remaining keys.

Vault nodes are grouped by a Harmony category. Examples surfaced:
- Cards: Life Saving Ordering
- Gameplay: Damage Cap Slider
- Workshop: Workshop Orb Adjuster
- Guardian: Guardian Respec Discount

## Directly inspected node examples

### Life Saving Ordering

Category: Harmony → Cards

| Level | Cost | Total | Remaining keys |
|---:|---:|---:|---:|
| 1 | 50 | 50 | 0 |

Source: https://mytower.app/vault/Life%20Saving%20Ordering

### Damage Cap Slider

Category: Harmony → Gameplay

| Level | Cost | Total | Remaining keys |
|---:|---:|---:|---:|
| 1 | 25 | 25 | 0 |

Source: https://mytower.app/vault/Damage%20Cap%20Slider

### Workshop Orb Adjuster

Category: Harmony → Workshop

| Level | Cost | Total | Remaining keys |
|---:|---:|---:|---:|
| 1 | 15 | 15 | 0 |

Source: https://mytower.app/vault/Workshop%20Orb%20Adjuster

### Guardian Respec Discount

Category: Harmony → Guardian

| Level | Value | Cost | Total | Remaining keys |
|---:|---:|---:|---:|---:|
| 1 | +33% | 5 | 5 | 25 |
| 2 | +66% | 10 | 15 | 15 |
| 3 | +100% | 15 | 30 | 0 |

Source: https://mytower.app/vault/Guardian%20Respec%20Discount

## Integration points surfaced elsewhere

Lab Damage and Lab EHP paths read relevant Vault values from the imported save. The UW Help article specifies Vault multipliers in the stat application order for Black Hole Size, Golden Tower Bonus, Ultimate Damage, and weapon-specific damage. These references are documented in Paths.md and Help.md.

## Gaps

- Full Vault node index and all categories not enumerated.
- Most nodes' values, level caps, costs, and interactions not extracted.
- The examples above are not representative of all Vault node cost curves.
- No general key-cost formula should be inferred from four examples.


## External cross-reference — Tower Hub v29 (not MyTower-origin data)

Tower Hub's Vault reference describes the v29 three-tree structure: Power (47 nodes / 223 levels), Harmony (33 / 65), and Enemy (36 / 1,080), across 15 groups. It reports 72,987 Keys to max, including 72,542 node-level Keys and 445 group-unlock Keys.

Source: [Tower Hub — The Vault](https://www.tower-hub.com/wiki/system/the-vault); see also [TowerHub.md](TowerHub.md) for the captured group-cost summary and source caveats.

This is a separate community reference snapshot (v29.0.1), not a replacement for the individual MyTower node snapshots above. The full MyTower node catalogue remains incomplete. The SDK's generated v29 Vault tables are separately marked unverified in the pinned 0.14.1 source; do not treat the two third-party sources as independent verification of those unverified rows.


## SDK Vault cross-check — legacy API tree vs versioned v29 reference — 2026-12-07

The pinned TheTowerSDK 0.14.1 commit `9a95672578fa064d71ddd54fad2ce5027a310b3a` contains **two different Vault data layers**. They must not be conflated:

1. `src/data/vault/tree.ts` is the legacy/runtime API tree model. Its source header explicitly describes only Power and Harmony.
2. `src/data/generated/vault-v29.generated.ts` is a separate versioned v29.0.0 key-cost reference. It contains Power, Harmony and Enemy trees, but explicitly sets `VAULT_V29_VERIFIED = false` because in-game spot-checks remain pending.

### Versioned SDK v29.0.0 generated reference

The three exported tree constants were inspected and counted from their literal node arrays and per-level `levelCosts`:

| SDK generated tree | Nodes | Cost levels | Sum of node-level Keys |
|---|---:|---:|---:|
| Power | 47 | 223 | 11,405 |
| Harmony | 33 | 65 | 1,305 |
| Enemy | 36 | 1,080 | 59,832 |
| **Total** | **116** | **1,368** | **72,542** |

The generated category records add 445 group-unlock Keys, giving 72,987 Keys including group unlocks. The source provenance string says 80/80 nodes were cross-confirmed against MyTower.app. That count equals the Power + Harmony nodes (47 + 33); it does not establish the 36-node Enemy tree. The same source explicitly says in-game spot-checks remain pending. Treat this as limited dataset provenance, not a verified live-game result.

### Legacy SDK API tree — separate data layer

The separate `src/data/vault/tree.ts` arrays contain:

| Legacy API tree | Nodes | Cost entries | Sum of literal Keys |
|---|---:|---:|---:|
| Power | 46 | 112 | 4,560 |
| Harmony | 48 | 48 | 745 |
| Enemy | Not represented | Not represented | Not represented |
| **Total** | **94** | **160** | **5,305** |

These values describe the legacy API model and must not be used as the SDK's v29.0.0 Vault reference. The previous version of this document compared only this API tree with Tower Hub and therefore understated the SDK's versioned v29 coverage. This section corrects that comparison.

### Tower Hub comparison

Tower Hub's v29.0.1 snapshot reports the same top-level structure as the SDK generated v29.0.0 reference: 47 Power nodes / 223 levels, 33 Harmony / 65, and 36 Enemy / 1,080; 72,542 node-level Keys plus 445 group-unlock Keys, 72,987 total.

| Comparison | SDK generated v29.0.0 | Tower Hub v29.0.1 | Result |
|---|---:|---:|---|
| Power nodes / levels | 47 / 223 | 47 / 223 | Counts match |
| Harmony nodes / levels | 33 / 65 | 33 / 65 | Counts match |
| Enemy nodes / levels | 36 / 1,080 | 36 / 1,080 | Counts match |
| Node-level Keys | 72,542 | 72,542 | Aggregate matches |
| Group unlock Keys | 445 | 445 | Aggregate matches |
| Total Keys | 72,987 | 72,987 | Aggregate matches |

This is strong structural and aggregate agreement between two versioned reference datasets, but it is **not two independent in-game verifications**: the SDK source records MyTower cross-confirmation for 80/80 nodes, while Tower Hub describes its own account/community-data basis. Preserve both provenance chains.

### Four direct MyTower node examples — exact source comparison

| MyTower directly observed node | MyTower cost | SDK generated v29.0.0 | Tower Hub v29 reference | Assessment |
|---|---:|---:|---:|---|
| Life Saving Ordering | 50 | 50 | Listed | Numeric match |
| Damage Cap Slider | 25 | 25 | 25 | Numeric match |
| Workshop Orb Adjuster | 15 | 15 | 15 | Numeric match |
| Guardian Respec Discount | 5 / 10 / 15 | 5 / 10 / 15 | 5 / 10 / 15 | Per-level match |

The legacy `src/data/vault/tree.ts` is a different model and does not contain all four of these v29 node definitions. For the four direct MyTower examples, compare against the versioned generated v29 reference, not only the legacy tree API.

### Audit conclusion

- MyTower direct page coverage remains **four node examples**, not a complete MyTower Vault catalogue.
- The pinned SDK 0.14.1 has both a legacy two-tree API model and a separate three-tree generated v29.0.0 reference.
- SDK generated v29.0.0 and Tower Hub v29.0.1 match at the node, level and aggregate-cost counts above.
- The SDK generated reference remains explicitly unverified in-game; Tower Hub remains an unofficial community source.
- Do not label the 116-node external catalogue as a complete MyTower page capture.

**Disposition:** The previous SDK comparison was incomplete and is corrected here. Reference-side v29 structure and totals now reconcile; MyTower-only node-page capture remains partial.


## Tower Hub internal Vault total discrepancy — 2026-12-07

A current indexed Tower Hub glossary result gives a different Vault aggregate from Tower Hub's dedicated Vault wiki page and Vault Planner:

| Tower Hub source | Harmony levels | Total Vault Keys | Scope / label |
|---|---:|---:|---|
| Dedicated Vault wiki | 65 | 72,987 | v29.0.1 structure; 72,542 node-level Keys + 445 group unlock Keys |
| Vault Planner | Not stated as an aggregate row in the retrieved snippet | 72,987 | Values as of v29; counts group unlocks and prerequisite nodes |
| Glossary | 67 | 73,022 | General glossary entry; no matching version/date label exposed in the retrieved text |
| SDK v0.14.1 generated v29 tree | 65 in the recorded Power/Harmony/Enemy structure | 72,987 | `VAULT_V29_VERIFIED = false`; in-game spot-checks pending |

**Discrepancy:** the Tower Hub Glossary is 35 Keys higher and states Harmony has 67 levels rather than the dedicated Vault wiki's 65. This is an internal Tower Hub source inconsistency, not evidence that the dedicated wiki or SDK is necessarily wrong. The SDK's generated Vault tree also carries an explicit unverified flag, so the 72,987 agreement between dedicated Tower Hub pages and SDK generated data is not independent in-game verification.

**Disposition:** retain the dedicated Vault wiki / Planner total of 72,987 as one source dataset and the Glossary's 73,022 / 67 Harmony levels as a separate conflicting statement. Do not calculate or infer the missing 35-Key source rows from the arithmetic difference. MyTower direct node coverage remains four examples; neither external source closes the MyTower page-capture gap.

Sources: [Tower Hub Vault wiki](https://www.tower-hub.com/wiki/system/the-vault) · [Tower Hub Vault Planner](https://www.tower-hub.com/tools/vault-planner) · [Tower Hub Glossary](https://www.tower-hub.com/glossary) · [SDK generated Vault tree](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/generated/vault-v29.generated.ts).


## Complete SDK v29.0.0 Vault node-cost reference — all 116 nodes — 2026-12-07

The pinned SDK file `src/data/generated/vault-v29.generated.ts` was parsed directly from its literal arrays. This appendix enumerates every node's exact per-level Key costs, stable Vault ID, group/category unlock price and dependency where supplied. It fills the **SDK cost-reference layer** that was previously absent from this MyTower file; it does not claim the 116 nodes were directly observed on MyTower pages. The source explicitly sets `VAULT_V29_VERIFIED = false` because in-game spot-checks remain pending. Per-level effect magnitudes are included only where the Tower Hub text extract exposes them; no missing effect values are inferred.

**Count check:** 47 Power + 33 Harmony + 36 Enemy = 116 nodes. This is consistent with the generated source's 47 / 33 / 36 node counts and 1,368 level-cost entries.

### Power tree — 47 nodes

| Group | Node / enemy stat | Vault ID | Dependency ID | Levels | Keys per level | Node total |
|---|---|---:|---:|---:|---|---:|
| Attack | Damage | 1 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Attack Speed | 10 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Critical Chance | 20 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Crit Factor | 30 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Damage / Meter | 40 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Multishot Chance | 50 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Rapid Fire Chance | 60 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Bounce Shot Chance | 70 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Super Crit Chance | 80 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Super Crit Mult | 90 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Rend Armor Chance | 100 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Attack | Rend Armor Mult | 110 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Defense | Health | 200 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Defense | Health Regen | 210 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Defense | Defense % | 220 | — | 3 | 20 / 40 / 70 | 130 |
| Defense | Defense Absolute | 230 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Defense | Thorn Damage | 240 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Defense | Knockback Chance | 250 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Defense | Knockback Force | 260 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Defense | Orb Speed | 270 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Defense | Orbs | 280 | — | 2 | 20 / 40 | 60 |
| Defense | Shockwave Size | 290 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Defense | Shockwave Frequency | 300 | — | 2 | 20 / 40 | 60 |
| Defense | Death Defy | 310 | — | 5 | 20 / 40 / 80 / 140 / 220 | 500 |
| Defense | Wall Health | 320 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Defense | Wall Rebuild | 330 | — | 5 | 20 / 40 / 80 / 140 / 220 | 500 |
| Utility | Cash Bonus | 400 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Utility | Cash / Wave | 410 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Utility | Coins / Kill | 420 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Utility | Coins / Wave | 430 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Utility | Free Attack Upgrade | 440 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Utility | Free Defense Upgrade | 450 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Utility | Free Utility Upgrade | 460 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Utility | Interest / Wave | 470 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Utility | Recovery Amount | 480 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Utility | Max Recovery | 490 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Utility | Enemy Attack Skip | 500 | — | 3 | 20 / 40 / 80 | 140 |
| Utility | Enemy Health Skip | 510 | — | 3 | 20 / 40 / 80 | 140 |
| Ultimate Weapons | Ultimate Damage | 600 | — | 5 | 5 / 10 / 20 / 35 / 55 | 125 |
| Ultimate Weapons | Chain Lightning Damage | 610 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Ultimate Weapons | Smart Missile Damage | 620 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Ultimate Weapons | Death Wave Damage | 630 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Ultimate Weapons | Inner Land Mine Damage | 640 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Ultimate Weapons | Golden Tower Bonus | 650 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Ultimate Weapons | Swamp Damage | 660 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Ultimate Weapons | Spotlight Bonus | 670 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |
| Ultimate Weapons | Black Hole Size | 680 | — | 5 | 10 / 20 / 40 / 70 / 110 | 250 |

### Harmony tree — 33 nodes

| Group | Node / enemy stat | Vault ID | Dependency ID | Levels | Keys per level | Node total |
|---|---|---:|---:|---:|---|---:|
| Gameplay | Auto Restart Run | 1000 | — | 1 | 20 | 20 |
| Gameplay | Ad Gem Stack | 1010 | — | 4 | 10 / 20 / 40 / 60 | 130 |
| Gameplay | Damage Cap Slider | 1020 | — | 1 | 25 | 25 |
| Gameplay | Global Presets | 1030 | — | 1 | 20 | 20 |
| Cards | Additional Card Slot | 1200 | — | 6 | 5 / 10 / 20 / 40 / 60 / 80 | 215 |
| Cards | Charge Berserker | 1210 | — | 1 | 5 | 5 |
| Cards | Demon Mode Automation | 1220 | — | 1 | 10 | 10 |
| Cards | Smart Demon Mode Automation | 1230 | 1220 | 1 | 25 | 25 |
| Cards | Nuke Automation | 1240 | — | 1 | 10 | 10 |
| Cards | Smart Nuke Automation | 1250 | 1240 | 1 | 25 | 25 |
| Cards | Death Ray Toggle | 1260 | — | 1 | 15 | 15 |
| Cards | Spawn Accelerator Toggle | 1270 | — | 1 | 20 | 20 |
| Cards | Life Saving Ordering | 1280 | — | 1 | 50 | 50 |
| Cards | Energy Shield Restriction | 1290 | — | 1 | 50 | 50 |
| Ultimate Weapons | Missile Barrage Automation | 1400 | — | 1 | 10 | 10 |
| Ultimate Weapons | Smart Missile Barrage Automation | 1410 | 1400 | 1 | 25 | 25 |
| Ultimate Weapons | Black Hole Size Slider | 1420 | — | 1 | 25 | 25 |
| Ultimate Weapons | Swamp Range Slider | 1430 | — | 1 | 25 | 25 |
| Modules | Auto Shatter Rare Modules | 1600 | — | 1 | 5 | 5 |
| Modules | Daily Mission Shard Type | 1610 | — | 1 | 10 | 10 |
| Modules | Free Mission Reroll | 1620 | — | 1 | 15 | 15 |
| Modules | Module Reroll Discount | 1630 | — | 8 | 5 / 10 / 15 / 20 / 25 / 30 / 35 / 40 | 180 |
| Modules | Module Presets | 1640 | — | 1 | 20 | 20 |
| Bots | Bot Respec Discount | 1800 | — | 3 | 5 / 10 / 15 | 30 |
| Bots | Bot Presets | 1805 | 1800 | 1 | 20 | 20 |
| Bots | Bot Range | 1810 | — | 4 | 10 / 20 / 30 / 40 | 100 |
| Bots | Bot Cooldown Sliders | 1820 | — | 1 | 15 | 15 |
| Workshop | Workshop Respec Discount | 2000 | — | 3 | 5 / 10 / 15 | 30 |
| Workshop | Workshop Presets | 2005 | 2000 | 1 | 20 | 20 |
| Workshop | Enhancements Discount | 2010 | — | 9 | 2 / 4 / 6 / 8 / 10 / 12 / 14 / 16 / 18 | 90 |
| Workshop | Workshop Orb Adjuster | 2020 | — | 1 | 15 | 15 |
| Guardians | Guardian Respec Discount | 2200 | — | 3 | 5 / 10 / 15 | 30 |
| Guardians | Guardian Presets | 2205 | 2200 | 1 | 20 | 20 |

### Enemy tree — 36 nodes

| Group | Node / enemy stat | Vault ID | Dependency ID | Levels | Keys per level | Node total |
|---|---|---:|---:|---:|---|---:|
| Simple | Basic — Attack (-1%) | 3000 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Simple | Basic — Health (-1%) | 3010 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Simple | Basic — Coin Bonus (+1%) | 3020 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Simple | Fast — Attack | 3100 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Simple | Fast — Health | 3110 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Simple | Fast — Speed (-1%) | 3120 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Simple | Tank — Attack | 3200 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Simple | Tank — Health | 3210 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Simple | Tank — Mass (-1%) | 3220 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Advanced | Boss — Attack (-1%) | 4000 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Advanced | Boss — Health (-1%) | 4010 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Advanced | Boss — Common Module Drop Chance (+0.1%) | 4020 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Advanced | Ranged — Attack | 4100 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Advanced | Ranged — Health | 4110 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Advanced | Ranged — Ranged Distance (-1%) | 4120 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Advanced | Protector — Attack | 4200 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Advanced | Protector — Health | 4210 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Advanced | Protector — Radius (-1%) | 4220 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Elites | Vampire — Attack (-1%) | 5000 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Elites | Vampire — Health (-1%) | 5010 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Elites | Vampire — Attack Speed (-1%) | 5020 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Elites | Scatter — Attack | 5100 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Elites | Scatter — Health | 5110 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Elites | Scatter — Attack Speed (-1%) | 5120 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Elites | Ray — Attack | 5200 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Elites | Ray — Health | 5210 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Elites | Ray — Attack Speed (-1%) | 5220 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Fleets | Saboteur — Attack Speed (-1%) | 6000 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Fleets | Saboteur — Health (-1%) | 6010 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Fleets | Saboteur — Miss Chance (+1%) | 6020 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Fleets | Commander — Pulse Effect (-1%) | 6100 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Fleets | Commander — Health | 6110 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Fleets | Commander — Pulse Speed (-1%) | 6120 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Fleets | Overcharge — Attack | 6200 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Fleets | Overcharge — Health | 6210 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |
| Fleets | Overcharge — Attack Exponent (-1%) | 6220 | — | 30 | 25 / 26 / 28 / 29 / 30 / 32 / 34 / 35 / 37 / 39 / 41 / 43 / 45 / 47 / 49 / 52 / 55 / 57 / 60 / 63 / 66 / 70 / 73 / 77 / 81 / 85 / 89 / 93 / 98 / 103 | 1,662 |

### Group unlock costs from the SDK generated source

| Tree | Group | Unlock Keys | Auto-unlocked |
|---|---|---:|---|
| Power | Attack | 25 | No |
| Power | Defense | 25 | No |
| Power | Utility | 25 | No |
| Power | Ultimate Weapons | 25 | No |
| Harmony | Gameplay | 0 | Yes |
| Harmony | Cards | 5 | No |
| Harmony | Ultimate Weapons | 5 | No |
| Harmony | Modules | 5 | No |
| Harmony | Bots | 10 | No |
| Harmony | Workshop | 10 | No |
| Harmony | Guardians | 10 | No |
| Enemy | Simple | 0 | Yes |
| Enemy | Advanced | 50 | No |
| Enemy | Elites | 100 | No |
| Enemy | Fleets | 150 | No |

**Scope note:** SDK generated source includes cost arrays and identifiers, not a universal per-level effect description for every node. Tower Hub's dedicated Vault page exposes selected effect rows and aggregate counts, while its Vault Planner exposes a current plan interface; hidden rows remain source-limited in the retrieved text. The MyTower direct page capture is still four node examples. This appendix does not fill the MyTower page gap, nor does the 72,987 aggregate agreement override the separate Tower Hub Glossary conflict (73,022 / 67 Harmony levels).

Source: [TheTowerSDK 0.14.1 generated v29 Vault reference](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/generated/vault-v29.generated.ts).


## Tower Hub page-rendering snapshot caveat — 2026-12-07

The current indexed Tower Hub Vault result and the opened HTML page for the same URL do **not** expose the same revision:

| Capture | Page's own verification / retrieval | Structure shown | Scope |
|---|---|---|---|
| Current indexed result | Last verified 2026-10-28; retrieved 2026-12-07 | Three trees: Power 47 nodes / 223 levels; Harmony 33 / 65; Enemy 36 / 1,080; 116 nodes; 72,987 Keys | v29.0.1; 16 data tables; detailed node/cost snippets |
| Opened HTML snapshot | Last verified 2026-07-29; opened 2026-12-07 | Two trees: Power and Harmony; no Enemy tree; one Harmony description table showing 18 rows | Pre-rework page snapshot; old tiered Power-node description and Harmony-only table |

The opened HTML explicitly describes the older two-tree Vault and legacy tiered Power upgrades. It is not evidence against the later three-tree v29.0.1 indexed reference; it is a preserved historical page state. Conversely, the current search-index extract does not make the old HTML capture disappear. Use the v29.0.1 current index for current three-tree structure, and retain the July HTML only for historical context.

The current indexed page's 16 data tables and the opened HTML's single visible table are retrieval/version differences, not an arithmetic contradiction. Full per-level effect rows remain partly hidden in the current search extract. The SDK v29 cost appendix added above fills the SDK cost-reference table, not Tower Hub's hidden effect cells.

Sources: [Tower Hub current Vault index](https://www.tower-hub.com/wiki/system/the-vault) · [Tower Hub older opened HTML snapshot](https://www.tower-hub.com/wiki/system/the-vault) · [Tower Hub Vault Planner](https://www.tower-hub.com/tools/vault-planner).
