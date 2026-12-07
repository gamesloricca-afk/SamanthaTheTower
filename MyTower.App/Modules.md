# MyTower.app — Modules (Observed References)

**Inspection date:** 2026-12-05  
**Coverage:** Module mechanics and data dependencies referenced by inspected MyTower pages. No complete standalone Module catalogue or item-detail route list was recovered.

## Where Modules appear in MyTower

- Lab Damage Path reads equipped module and its substats, and can include module labs in the evaluated upgrade set.
- Advanced Enemy Stats autofill reads Generator module substats (main and assist) and substat efficiency.
- UW Help describes Core module substats as additive inputs to corresponding UW stats, with examples such as Golden Tower - Bonus and Death Wave - Cooldown.
- UW Help describes module-specific effects and their interactions with Ultimate Weapons.

## Module names explicitly surfaced in inspected Help content

| Module | Observed interaction described by Help |
|---|---|
| Dimension Core | Chain Lightning can also strike the initially hit enemy; modifies Shock chance/multiplier and stacking |
| Tactical Barrage | Smart Missile Core effect; modifies Missile Radius and Missile Amplifier and redirects missiles |
| Harmony Conductor | Poisoned enemies sometimes miss their attacks |
| Om Chip | Locks a Spotlight beam onto a Boss and increases damage taken by nearby enemies |
| Galaxy Compressor | Reduces cooldown timers when Recovery Packages are collected; Poison Swamp is excluded |
| Multiverse Nexus | Shares a timer among Death Wave, Golden Tower, and Black Hole |
| Space Displacer | Places additional Inner Land Mines using ILM damage |
| Magnetic Hook | Places additional Inner Land Mines using ILM damage |
| Pulsar Harvester | Applies enemy leveldowns; referenced by Lab Damage Path when estimating enemy health |

These are examples explicitly named in the inspected Help/path content, not a full list of modules or their rarities.

## Module inputs and substats

The inspected pages establish these data shapes:
- Equipped module identity and substats are part of the Lab Damage Path build state.
- Core module substats can add to UW upgrade stats, including weapon-specific bonus/cooldown fields.
- Advanced Enemy Stats reads Generator module main and assist substats and a substat-efficiency value.
- ILM Plus Path exposes primary and assist Core substat selectors for ILM Damage and Quantity, plus a substat-efficiency input.

## Limits

- No complete list of module families, named modules, rarity tiers, merge/level rules, shard costs, or all substat tables was directly extracted.
- No standalone module item detail pages were confirmed in the public indexed results.
- The names above must not be treated as a complete catalogue.
- The exact formulas for each module effect should be taken from the relevant direct page or Help section; do not extrapolate one module's behavior to another.


## Additional UW interactions explicitly described by Help

Source: https://mytower.app/help/ultimate-weapons (inspected 2026-12-05).

| Module | More precise Help statement | Boundary |
|---|---|---|
| Dimension Core | Each Chain Lightning cast has a 60% chance to also strike the enemy hit by the triggering projectile; doubles Shock Chance and Shock Multiplier bonus and permits Shock stacking (5–20 stacks by rarity). | Help description; no independent game-code verification |
| Tactical Barrage | Doubles Missile Radius and Missile Amplifier bonuses. Periodically fires a homing missile at the enemy with the most Smart Missile hits (ties use target priority, then nearest); its hit redirects all Smart Missiles in flight to that enemy. | Help description; timing depends on rarity (14/10/6/2 s) |
| Om Chip | When a Boss spawns, locks a Spotlight beam to it until death; nearby enemies receive additional damage, listed as ×2–×15 by rarity. | Help description |
| Galaxy Compressor | Reduces each applicable cooldown timer when a Recovery Package is picked up; Poison Swamp is excluded. | Help lists 10/13/17/20 seconds by rarity |
| Multiverse Nexus | Shares a cooldown among active, unlocked, switched-on Death Wave, Golden Tower, and Black Hole. Switching one of these on mid-run resets all three shared timers to the new average. | Help description; Poison Swamp is excluded |
| Space Displacer | Places additional Inner Land Mines that use Inner Land Mines damage. | Help description; can operate without ILM unlocked |
| Magnetic Hook | Places additional Inner Land Mines that use Inner Land Mines damage. | Help description; can operate without ILM unlocked |
| Pulsar Harvester | Lowers enemy health levels; Help notes this can affect Smite/Consume health-based damage and Chain Thunder cap progression in the described scenarios. | Preserve the individual mechanic context; do not generalize |

### Module substats and UW stat calculation

The Help article places Core module substats after the relevant lab and selected early multipliers in its UW stat calculation order. Examples include Golden Tower - Bonus and Death Wave - Cooldown. For Golden Tower Bonus, the article places the Core additive substat before the Golden Tower Bonus Vault multiplier. For UW damage stats, the Core factor participates in the damage formula.

This is an order-of-operations statement from MyTower Help, not a complete Core substat catalogue. The current notes do not establish all substat names, caps, efficiencies, or rarity scaling.

### Important separation

- Module main effects, module substats, and module rarity-dependent behavior are separate data concepts.
- A module named in this Help article is not evidence that the complete module catalogue has been captured.
- Keep the exact Help source URL with every interaction and do not promote a third-party description to verified game behavior without corroboration.


### Harmony Conductor — Poison Swamp interaction

Ultimate Weapons Help states that Harmony Conductor can cause poisoned enemies to sometimes miss their attacks. This is a Help-described interaction only; this pass did not inspect Harmony Conductor's standalone module detail page, rarity scaling, probability, duration, or exact trigger conditions.

Source: [MyTower Help — Ultimate Weapons](https://mytower.app/help/ultimate-weapons), rechecked 2026-12-05.


## Pulsar Harvester — Tower Hub external calculator cross-reference

Tower Hub provides a dedicated calculator at [Pulsar Harvester](https://www.tower-hub.com/tools/pulsar-harvester). Its v29 page models a proc on each projectile hit, reducing one enemy's health and attack level. The page describes a level-400 cap (399 with Light Speed Shots), rarity chances of Epic 1%, Legendary 1.5%, Mythic 2% and Ancestral 2.5%, and an average of 40 hits per proc for its time estimates.

The page explicitly treats hits per second as a user assumption and proc/time totals as averages. It distinguishes flat damage sources that benefit from level reduction from percentage-of-health damage sources that do not. These are Tower Hub model claims, not MyTower table rows or independent game-code verification.

See [TowerHub.md](TowerHub.md) for the source and caveats. Preserve this as a separate cross-reference; do not fill missing MyTower module table rows from the calculator.


## Full module reference cross-check — Tower Hub and TheTowerSDK 0.14.1 — 2026-12-06

The MyTower pages inspected so far name nine modules through Help and Path interactions. That is not the complete module catalogue. The pinned SDK's `src/data/modules/info.data.ts` contains 52 named module records, grouped evenly as 13 Cannon, 13 Armor, 13 Generator and 13 Core. Tower Hub's Modules reference independently confirms the four module families and documents acquisition, merging, rarity caps, substats and Assist Modules.

**SDK source identity:** TheTowerSDK 0.14.1, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. The `infoIndex` is a save-catalog index; it is not a module level, rarity, or ranking. The SDK source has a reserved/absent index 49 between entries 48 and 50. Do not invent a module name for that gap.

### SDK module catalogue — 52 named records

| Module family | Standard / non-unique records | Unique-effect records |
|---|---|---|
| Cannon | Energy Cannon; Matter Cannon; Bounce Blitzer; Swiftstrike Blitzer; Rapidreach Blitzer; Omniboost Blitzer | Havoc Bringer; Death Penalty; Being Annihilator; Astral Deliverance; Shrink Ray; Amplifying Strike; Gilded Sniper |
| Armor | Energy Barrier; Matter Barrier; Nano Intercept; Photon Counter; Solar Reflector; Diamond Nanowall | Wormhole Redirector; Negative Mass Projector; Space Displacer; Anti-Cube Portal; Sharp Fortitude; Orbital Augment; Sentry Protocol |
| Generator | Matter Converter; Energy Converter; Stellar Lift; Orbital Sail; Solar Dyson Sphere; Antimatter Reactor | Black Hole Digestor; Pulsar Harvester; Galaxy Compressor; Singularity Harness; Project Funding; Restorative Bonus; Infinity Threshold |
| Core | Energy Chip; Matter Chip; Chronosync; Eon Mind; Galactic Librarian; Matrix Sim | Multiverse Nexus; Dimension Core; Harmony Conductor; Om Chip; Magnetic Hook; Primordial Collapse; Tactical Barrage |

**Catalogue count:** 24 standard records + 28 unique-effect records = 52 named records. This is SDK reference coverage, not 52 direct MyTower detail-page captures. The nine names in the existing MyTower Help/path sample all occur in the SDK catalogue.

### Module progression and system structure cross-check

Tower Hub's Modules page (last verified 2026-10-28) documents:
- Module unlock at Tier 2 Wave 90; first unlock grants 10 free tickets. Gem pulls: 20 gems for one, 200 for ten.
- Standard Banner pull rarity: Common 68.5%, Rare 29%, Epic 2.5%; 10-pull guarantees at least one Rare; pity guarantees an Epic after 150 pulls without one.
- Four families: Cannon (attack), Armor (defense), Generator (utility), Core (Ultimate Weapons).
- Three distinct stat layers: main effect, sub-module effects, and unique effect. Leveling raises the main effect; it does not itself reroll substats.
- Additional substat slots unlock at module levels 41, 101, 141, 161, 201 and 241, subject to the module's rarity cap.
- A module's usable max level progresses from Rare 30, Rare+ 40, Epic 60, Epic+ 80, Legendary 100, Legendary+ 120, Mythic 140, Mythic+ 160, Ancestral 200, then Ancestral 1–5 stars at 220/240/260/280/300.
- Rare-origin modules can merge to Legendary+ but do not gain unique effects; natural Epic modules are the source of unique effects. Ancestral 5-star progression requires 18 total copies of the same natural Epic per Tower Hub's merge table.
- Assist Modules unlock at Tier 19 Wave 40; each assist slot costs 1,000 stones. Tower Hub lists the assist unique-effect rarity progression as 1,000 + 1,000 + 1,200 + 1,400 = 4,600 stones.

These are Tower Hub reference claims, not direct MyTower page captures. The SDK's `costs.ts` separately defines a 300-row module coin/shard progression and reroll-cost arrays; retain that code-derived source separately from Tower Hub's selected cost checkpoints.

### Sub-module effects: coverage and source differences

Tower Hub's Sub-Module Effects reference (last verified 2026-10-28) lists 73 effects: 17 Cannon, 17 Armor, 13 Generator and 26 Core. The SDK's `enums.data.ts` and `substats.ts` separately encode substat clusters, categories, rarity availability and values. A substat dash/empty entry means the effect is not available at that rarity; it is not a zero-value roll.

One concrete numeric discrepancy requires preservation rather than silent normalization:

| Substat | Rarity | Tower Hub | SDK 0.14.1 | Audit note |
|---|---|---:|---:|---|
| Critical Chance | Epic | +4% | +6% | Source mismatch |
| Critical Chance | Legendary | +6% | +8% | Source mismatch |
| Critical Chance | Mythic | +8% | +10% | Source mismatch |
| Critical Chance | Ancestral | +10% | +10% | Matches |

The Tower Hub page displays Critical Chance as +2%, +3%, +4%, +6%, +8%, +10% from Common through Ancestral. SDK `substats.ts` encodes +2%, +3%, +6%, +8%, +10%, +10%. The difference begins at Epic. This may be a version difference or a source transcription defect; the pinned SDK version and Tower Hub verification date are not identical proof of the same game build. Keep both values with provenance until an in-game/current-version capture resolves it.

Other values can differ in representation without being a real disagreement. Example: Tower Hub may display Defense Absolute as percentage-style 15/25/40/100/500/1000 while SDK represents equivalent multiplier-like strings 0.15x/0.25x/0.4x/1x/5x/10x. Normalize units before comparing; do not flag those as conflicts solely because the notation differs.

Additional SDK literal anomalies and overlaps to preserve:
- **Multishot Chance — Common:** SDK records `+0.3`, while Tower Hub's table marks Common as unavailable (n/a). Do not assume this is a valid Common roll without a matching current in-game capture.
- **Damage / Meter:** Tower Hub displays 0.005 / 0.01 / 0.025 / 0.04 / 0.075 / 0.15 under a meter-labelled column; SDK stores +3% / +5% / +7% / +14% / +20% / +30%. These are not directly comparable without resolving the unit and scale convention.
- **Chrono Field - Duration, Legendary:** SDK's literal is `43s`; Tower Hub displays +4s. This may be a malformed SDK transcription, but retain the raw SDK literal and flag it rather than silently correcting it.
- **Orb Speed, Legendary:** SDK literal is `1.5` without a leading plus sign, while Tower Hub displays 1.5; likely a formatting-only difference.
- **Shockwave Frequency, Mythic:** SDK literal is `+-3`; preserve as a source anomaly until checked against the game display.

The Tower Hub page's text capture exposes only the first 10 rows in each family despite its “Show all” counts. The full SDK tables above complete the pinned SDK side; they do not establish that every Tower Hub row has been compared.

### MyTower-to-reference mapping

| Module named in MyTower pages | SDK catalogue | Tower Hub family | MyTower direct detail table |
|---|---|---|---|
| Dimension Core | Present | Core | Not captured in this audit |
| Tactical Barrage | Present | Core | Not captured |
| Harmony Conductor | Present | Core | Not captured |
| Om Chip | Present | Core | Not captured |
| Galaxy Compressor | Present | Generator | Not captured |
| Multiverse Nexus | Present | Core | Not captured |
| Space Displacer | Present | Armor | Not captured |
| Magnetic Hook | Present | Core | Not captured |
| Pulsar Harvester | Present | Generator | Not captured |

The existing MyTower content describes Help/path interactions for these modules, not their full standalone detail pages. Keep unique effect behavior, rarity scaling, substats and main-effect level curves as separate fields. A Help mention does not count as a module-page extraction.

### Completeness and disposition

| Audit dimension | Status |
|---|---|
| SDK module identity catalogue | **52/52 named records inventoried** |
| Module family distribution | **13 per family** |
| Tower Hub system structure | **Cross-referenced** |
| Tower Hub sub-module effect count | **73/73 reference count recorded** |
| SDK substat catalog | **Source inspected; selected values compared** |
| MyTower Help/path named modules | **9/9 found in SDK catalogue** |
| MyTower standalone module detail pages | **Not captured** |
| Full MyTower main-effect/substat/unique-effect tables | **Incomplete** |
| Critical Chance substat rarity values | **Open source discrepancy (Epic–Mythic)** |

**Disposition:** reference-side module catalogue and system structure have been expanded. The MyTower-only Modules audit remains partial because no complete standalone detail-page capture was obtained. No SDK or Tower Hub value is represented as a MyTower observation.


## Complete SDK module substat value tables — pinned 0.14.1 — 2026-12-07

The following tables transcribe the pinned SDK `src/data/modules/substats.ts` catalog. This fills the **SDK reference-value** layer, not missing MyTower standalone pages. Empty cells mean the SDK catalog does not list that rarity for the effect; they are not zero values. Source commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`.

### Cannon (17 SDK chart entries)

| Substat | Common | Rare | Epic | Legendary | Mythic | Ancestral |
|---|---:|---:|---:|---:|---:|---:|
| Attack Speed | +0.3 | +0.5 | +0.7 | +1 | +3 | +5 |
| Critical Chance | +2% | +3% | +6% | +8% | +10% | +10% |
| Critical Factor | +2x | +4x | +5x | +8x | +12x | +15x |
| Attack Range | +2m | +4m | +8m | +12m | +20m | +30m |
| Damage / Meter | +3% | +5% | +7% | +14% | +20% | +30% |
| Multishot Chance | +0.3 | +3% | +5% | +7% | +10% | +13% |
| Multishot Targets | — | — | +1 | +2 | +3 | +4 |
| Rapid Fire Chance | — | +2% | +4% | +6% | +9% | +12% |
| Rapid Fire Duration | — | +0.4s | +0.8s | +1.4s | +2.5s | +3.5s |
| Bounce Shot Chance | — | +2% | +3% | +5% | +9% | +12% |
| Bounce Shot Targets | — | — | +1 | +2 | +3 | +4 |
| Bounce Shot Range | — | +0.5m | +0.8m | +1.2m | +1.6m | +2m |
| Super Crit Chance | — | — | +3% | +5% | +7% | +10% |
| Super Crit Multi | — | — | +2x | +3x | +5x | +7x |
| Rend Armor Chance | — | — | — | +2% | +5% | +8% |
| Rend Armor Multi | — | — | — | +2% | +5% | +8% |
| Max Rend Armor Multi | — | — | — | +2x | +3x | +5x |

### Defense (17 SDK chart entries)

| Substat | Common | Rare | Epic | Legendary | Mythic | Ancestral |
|---|---:|---:|---:|---:|---:|---:|
| Health Regen | +0.2x | +0.4x | +0.6x | +1x | +2x | +4x |
| Defense % | +1% | +2% | +3% | +5% | +6% | +8% |
| Defense Absolute | 0.15x | 0.25x | +0.4x | +1x | +5x | +10x |
| Thorns Damage | — | — | +2% | +4% | +7% | +10% |
| Lifesteal | — | — | +0.3% | +0.5% | +1.5% | +2% |
| Knockback Chance | — | — | +2% | +4% | +6% | +9% |
| Knockback Force | — | — | +0.1 | +0.4 | +0.9 | +1.5 |
| Orb Speed | — | — | +1 | 1.5 | +2 | +3 |
| Orbs | — | — | — | — | +1 | +2 |
| Shockwave Size | — | — | +0.1 | +0.3 | +0.7 | +1 |
| Shockwave Frequency | — | — | -1 | -2 | +-3 | -4 |
| Land Mine Damage | — | +0.3x | +0.5x | +1.5x | +5x | +8x |
| Land Mine Chance | — | +1.5% | +3% | +6% | +9% | +12% |
| Land Mine Radius | — | +0.1 | +0.15 | +0.3 | +0.75 | +1 |
| Death Defy | — | — | — | +1.5% | +3.5% | +5% |
| Wall Health | — | — | +0.2x | +0.4x | +0.9x | +1.2x |
| Wall Rebuild | — | — | -20s | -40s | -60s | -100s |

### Generator (13 SDK chart entries)

| Substat | Common | Rare | Epic | Legendary | Mythic | Ancestral |
|---|---:|---:|---:|---:|---:|---:|
| Cash Bonus | +0.1x | +0.2x | +0.3x | +0.5x | +1.2x | +2.5x |
| Cash / Wave | +30 | +50 | +100 | +200 | +500 | +1000 |
| Coins / Kill Bonus | +0.1x | +0.2x | +0.3x | +0.4x | +0.5x | +0.6x |
| Coins / Wave | +20 | +35 | +60 | +120 | +200 | +350 |
| Free Attack Upgrade | +2% | +4% | +6% | +8% | +10% | +12% |
| Free Defense Upgrade | +2% | +4% | +6% | +8% | +10% | +12% |
| Free Utility Upgrade | +2% | +4% | +6% | +8% | +10% | +12% |
| Interest / Wave | — | — | +2% | +4% | +6% | +8% |
| Recovery Amount | — | — | +3% | +5% | +7% | +10% |
| Max Recovery | — | — | +0.4x | +0.7x | +1x | +1.5x |
| Package Chance | — | — | +5% | +8% | +11% | +15% |
| Enemy Health Level Skip | — | — | +2% | +4% | +6% | +8% |
| Enemy Attack Level Skip | — | — | +2% | +4% | +6% | +8% |

### Core (25 SDK chart entries)

| Substat | Common | Rare | Epic | Legendary | Mythic | Ancestral |
|---|---:|---:|---:|---:|---:|---:|
| Golden Tower - Bonus | — | — | +1x | +2x | +3x | +4x |
| Golden Tower - Duration | — | — | — | +2s | +4s | +7s |
| Golden Tower - Cooldown | — | — | — | -6s | -8s | -12s |
| Black Hole - Size | +2m | +4m | +6m | +8m | +10m | +12m |
| Black Hole - Duration | — | — | — | +2s | +3s | +4s |
| Black Hole - Cooldown | — | — | — | -2s | -3s | -4s |
| Spotlight - Bonus | +1.2x | +2.5x | +3.5x | +10x | +15x | +20x |
| Spotlight - Angle | — | — | +3° | +6° | +11° | +15° |
| Chrono Field - Duration | — | — | — | 43s | +7s | +10s |
| Chrono Field - Speed Reduction | — | — | +3% | +8% | +11% | +15% |
| Chrono Field - Cooldown | — | — | — | -4s | -7s | -10s |
| Death Wave - Damage | +8x | +15x | +25x | +50x | +100x | +250x |
| Death Wave - Cooldown | — | — | — | -6s | -10s | -13s |
| Smart Missiles - Damage | +8x | +15x | +25x | +50x | +100x | +250x |
| Smart Missiles - Quantity | — | — | 1 | +2 | +4 | +5 |
| Smart Missiles - Cooldown | — | — | — | -2s | -4s | -6s |
| Inner Land Mines - Damage | +2x | +5x | +15x | +40x | +100x | +150x |
| Inner Land Mines - Quantity | — | — | — | 1 | +2 | +3 |
| Inner Land Mines - Cooldown | — | — | -5s | -8s | -10s | -13s |
| Poison Swamp - Damage | +0.5x | +0.8x | +1.5x | +4x | +10x | +20x |
| Poison Swamp - Duration | — | — | — | +5s | +10s | +13s |
| Poison Swamp - Chance | — | +3% | +4% | +8% | +11% | +15% |
| Chain Lightning - Damage | +8x | +15x | +25x | +50x | +100x | +250x |
| Chain Lightning - Quantity | — | — | +1 | +2 | +3 | +4 |
| Chain Lightning - Chance | +2% | +4% | +6% | +9% | +12% | +15% |

### SDK data-only exception not listed in its chart-mirrored catalogue

| Category | Substat | Common | Rare | Epic | Legendary | Mythic | Ancestral | Note |
|---|---|---|---|---|---|---|---|---|
| Core | Death Wave - Quantity | — | — | +1 | +2 | +3 | +4 | Present in SDK save/module cluster data; omitted from the chart-mirrored `MODULE_SUBSTAT_CANONICAL_DATA` and exposed separately as `MODULE_SUBSTATS_MISSING_FROM_CHART` |

**SDK count:** 72 chart-mirrored entries (Cannon, Defense, Generator, Core) plus one Core data-only exception = 73 SDK definitions. Tower Hub labels its visible substat catalogue as 73 effects; this count difference is not silently reconciled because the SDK explicitly calls Death Wave - Quantity missing from the chart. The prior 73 count in the cross-reference is Tower Hub's page count, not a claim that both source catalogues have identical membership.

**Tower Hub overlap and discrepancy controls:** the opened Tower Hub page shows only the first 10 of each family in its text capture, despite “Show all” counts of 17 Cannon, 17 Armor, 13 Generator and 26 Core. The previously documented Critical Chance rarity mismatch remains open (Epic/Legendary/Mythic: Tower Hub +4/+6/+8%; SDK +6/+8/+10%). Values such as Defense Absolute are represented in different units (Tower Hub 15/25/40/100/500/1000; SDK 0.15x/0.25x/0.4x/1x/5x/10x) and should be normalized before being called conflicts. Do not claim all 73 Tower Hub rows have been compared until their full table rows are accessible.

Source links: [SDK substats.ts](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/modules/substats.ts) · [Tower Hub Sub-Module Effects](https://www.tower-hub.com/wiki/module/sub-module-effects).


## Tower Hub sub-module effects page refresh — 2026-12-07

The current indexed Tower Hub page identifies its Sub-Module Effects reference as **last verified 2026-10-28**, with four family tables and 73 total effects: Cannon 17, Armor 17, Generator 13 and Core 26. The text capture exposes the first 10 rows in each family; the “Show all” counts expose family sizes but do not reveal the remaining row values in this capture. The full SDK table remains transcribed separately above.

### Additional rules exposed by the current Tower Hub page

- Each sub-module effect rolls its rarity independently of the module's own rarity.
- A sub-module effect cannot exceed the rarity of its parent module; an Epic module can therefore carry Common, Rare or Epic effects, but not Legendary or higher.
- Assist Module sub-module bonuses do not break hard caps.
- The page explicitly lists these hard caps: Defense 98%; Chrono Field speed reduction 90%; Wall rebuild 150s; Shockwave Frequency 7s; Inner Land Mine cooldown 37s.
- For Core damage effects (Death Wave, Smart Missiles, Inner Land Mines, Poison Swamp and Chain Lightning), Tower Hub says the effect is added to that weapon's own Damage multiplier, not multiplied with it.

These are Tower Hub reference statements, not direct MyTower page observations. Keep them external-unverified unless independently supported by current in-game evidence. The page's own note says its numbers and mechanics were checked against its own account data and the community wiki; that provenance is not the same as first-party source code or a MyTower capture.

Source: [Tower Hub — Sub-Module Effects](https://www.tower-hub.com/wiki/module/sub-module-effects) (last verified 2026-10-28).


## Core UW damage substat application — current Tower Hub + SDK cross-check — 2026-12-07

The current indexed [Tower Hub Sub-Module Effects page](https://www.tower-hub.com/wiki/module/sub-module-effects) adds an explicit interpretation note for Core-module Damage [x] rows (Death Wave, Smart Missiles, Inner Land Mines, Poison Swamp and Chain Lightning): the row is **added to that weapon's own Damage multiplier**, not multiplied by the weapon multiplier. Tower Hub gives the example that an Ancestral +250 on a maxed Chain Lightning (x7,961) adds only about 3%.

The pinned SDK 0.14.1 Effective Paths implementation is consistent with additive application for these weapon damage substats:

- `chainLightningDamage(base, substat, ...)` starts from `(base + substat)` before perk/vault factors.
- `deathWaveDamage(base, substat, ...)` starts from `(base + substat)` before its Vault multiplier.
- `smartMissileDamage(base, substat, ...)` starts from `(base + substat)` before its Vault multiplier.
- `innerLandMineDamage(base, substat, ...)` starts from `(base + substat)` before its Vault multiplier.

This is implemented in `src/mechanics/effective-paths/ultimate-weapons.ts` at commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. The helper `plain(base, substat)` also expresses the additive pattern for stats such as Chain Lightning chance and Spotlight angle.

**Terminology guard:** this additive Core **substat** is not the same thing as the Core module's main-effect multiplier. Do not replace the weapon's own damage multiplier with a multiplicative `base × substat` interpretation. MyTower Help's general damage chain mentions a Core module factor but does not spell out the Core damage-substat operation; that wording is not sufficient to declare a MyTower-vs-SDK conflict.

**Coverage limit:** the current Tower Hub text extract still exposes only 10 of 26 Core rows. This formula note does not fill the remaining Core table rows, and it does not close the missing MyTower standalone module pages. The full SDK table and the Tower Hub visible-row range remain separately labelled.

Source: [SDK Effective Paths UW stat application](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/mechanics/effective-paths/ultimate-weapons.ts) · [Tower Hub Sub-Module Effects](https://www.tower-hub.com/wiki/module/sub-module-effects).


## Complete SDK unique-module rarity values — pinned 0.14.1 — 2026-12-07

The existing SDK catalogue lists all 52 module names but does not put every unique-effect rarity value in one numeric table. This section adds all **28 unique module templates** from the pinned SDK. The values are in Epic / Legendary / Mythic / Ancestral order. The final column preserves the SDK's static effect description (with its default/max placeholder resolved where the source uses a dynamic rarity value); raw numeric values are not unit-normalized across modules.

**Provenance:** `thetowersdk@0.14.1`, commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`, `src/data/modules/templates.ts`, source blob `b1e351e0b4ec826a678ddea5c6475d76213ce322`. All 28 unique templates have minimum rarity Epic and maximum rarity Ancestral 5 in this SDK source.

| Family | Unique module | SDK rarity values (Epic / Legendary / Mythic / Ancestral) | SDK effect description |
|---|---|---|---|
| Cannon | Astral Deliverance | 20 / 40 / 60 / 80 | Bounce Shot's range is increased by 3% of the Tower's total range. Each bounce increases the projectile damage by +80%. |
| Cannon | Being Annihilator | 5 / 7 / 10 / 14 | Gain 14% Super Crit chance. When you Super Crit, your next 5 shots are guaranteed Super Crits. |
| Cannon | Death Penalty | 5 / 8 / 11 / 15 | Chance of 15% to mark an enemy for death when it spawns, causing the first hit to destroy it. |
| Cannon | Havoc Bringer | 10 / 13 / 15 / 20 | 20% chance for Rend Armor to instantly go to max. |
| Cannon | Shrink Ray | 10 / 20 / 30 / 40 | Attacks have a 1% chance to apply a non-stacking effect that decreases the enemy mass by 40%. |
| Cannon | Amplifying Strike | 5 / 11 / 18 / 26 | Killing a Boss, Elite, or Fleet enemy increases Tower damage by 5x for 26 seconds. |
| Armor | Anti-Cube Portal | 10 / 15 / 20 / 25 | Enemies take x25 damage for 7s after they are hit by a shockwave. |
| Armor | Negative Mass Projector | 1 / 1.5 / 2 / 2.5 | If an orb doesn't kill the enemy it will apply a stacking debuff, reducing its damage and speed by 2.5% per hit, to a max reduction of 50%. |
| Armor | Wormhole Redirector | 25 / 50 / 75 / 100 | Health Regen can heal up to 100% of Package Max Recovery. |
| Armor | Space Displacer | 15 / 20 / 25 / 30 | Landmines have a 30% chance to spawn as Inner Land Mines (20 max) instead of a normal mine. These mines autonomously move and organize around the tower. |
| Armor | Sharp Fortitude | 1.25 / 1.5 / 2 / 2.5 | Increases wall's health and regen by x2.5. Enemies take +1% increased damage from wall thorns per subsequent hit. |
| Armor | Orbital Augment | 2 / 4 / 6 / 8 | Adds 8 orbiting Electrons around the tower. Each Electron deals damage equal to 10% of wave health to any enemies they hit. |
| Generator | Singularity Harness | 5 / 8 / 11 / 15 | Increases the range of each bot by +15m. Enemies hit by the Flame bot receive double damage. |
| Generator | Galaxy Compressor | 10 / 13 / 17 / 20 | Collecting a recovery package reduces the cooldown of all Ultimate Weapons by 20s. |
| Generator | Pulsar Harvester | 1 / 1.5 / 2 / 2.5 | Each time a projectile hits an enemy, there is a 2.5% chance that it will reduce the enemy's Health and Attack level by 1. |
| Generator | Black Hole Digestor | 3 / 5 / 7 / 10 | Temporarily get +10% extra Coins/Kill bonus for each free upgrade you got on the current wave. Free upgrades cannot increase the Tower Range. |
| Generator | Project Funding | 12.5 / 25 / 50 / 100 | Tower damage is multiplied by 100% of the number of digits in your current cash. |
| Generator | Restorative Bonus | 15 / 20 / 25 / 30 | Packages grant a 50% attack speed boost for 30s, decaying for 60 seconds. |
| Core | Om Chip | 2 / 4 / 7 / 15 | Spotlight will rotate to focus a boss. Boss reflects the light around it to nearby enemies, increasing by x15 the damage they receive. |
| Core | Harmony Conductor | 15 / 20 / 25 / 30 | 30% chance of poisoned enemies to miss attack. Boss chance is halved. |
| Core | Dimension Core | 5 / 10 / 15 / 20 | Chain Lightning have 60% chance of hitting the initial target. Shock chance and miltiplier is doubled. If the shock is applied to the same enemy the shock multiplier will add up to a max stack of 20. |
| Core | Multiverse Nexus | 20 / 10 / 1 / -10 | Death Wave, Golden Tower and Black Hole will always activate at the same time, with the shared cooldown adjusted by rarity: +20s (Epic), +10s (Legendary), +1s (Mythic) or -10s (Ancestral). |
| Core | Magnetic Hook | 1 / 2 / 3 / 4 | 4 Inner Land Mines are fired when Fleets and Bosses enter Tower range. 25% of Elites have Inner Land Mines fired at them as they enter tower range. |
| Core | Primordial Collapse | 60 / 65 / 75 / 90 | Spawns one additional Black Hole. Damage from enemies within a Black Hole is decreased by 90%. |
| Armor | Sentry Protocol | 1 / 2 / 3 / 4 | Reduces orb speed to zero; orbs fire 4 mini orbs at enemies instead. |
| Cannon | Gilded Sniper | 0.1 / 0.2 / 0.3 / 0.4 | On enemy death, has a 40% chance (Ancestral; rarity values are 10%, 20%, 30%, 40%) to apply all active coin bonuses, even outside their range. |
| Core | Tactical Barrage | 14 / 10 / 6 / 2 | Doubles Smart Missile's Radius and Amplifier lab bonuses. Fires a Homing Missile every 2s, targeting the enemy with highest missile stack and focusing active Smart Missiles to the new target. |
| Generator | Infinity Threshold | 1000 / 2000 / 3000 / 4000 | Free upgrades can grant 4000 extra levels to Damage, Health, and Health Regen. |

**Interpretation:** the four rarity values are source literals, not a universal unit. Depending on the module, a value can represent a percentage, seconds, multiplier, count, range or another effect parameter. Use the accompanying effect description and the exact module-specific mechanics; never compare these raw numbers between different modules. Descriptions and rarity values are SDK declarations, not direct MyTower captures. Tower Hub's individual module pages remain a separately versioned external source, and the known differences in module substats (for example Critical Chance Epic–Mythic) remain unresolved as documented above.

This table fills the SDK unique-effect numeric-reference gap. It does not fill missing MyTower standalone module detail pages, and it does not change the 73 substat catalogue reconciliation.


## Tower Hub visible sub-module rows — full transcription of retrieved first 10 per family — 2026-12-07

The earlier Tower Hub comparison recorded the family counts and the fact that only the first 10 rows were exposed. This supplement now transcribes those **40 visible Tower Hub rows** from the opened HTML capture and cross-checks the retrieval against the newer indexed extract. The opened HTML page is labelled last verified 2026-07-29; the newer indexed result is labelled last verified 2026-10-28. The first-10 values below are the same in both retrieved representations.

Values are in Common / Rare / Epic / Legendary / Mythic / Ancestral order. Preserve Tower Hub's displayed units and labels exactly; do not normalize them silently into the SDK representation.

### Cannon — Tower Hub rows 1–10 of 17

| Substat | Common | Rare | Epic | Legendary | Mythic | Ancestral |
|---|---:|---:|---:|---:|---:|---:|
| Attack Speed | 0.3 | 0.5 | 0.7 | 1 | 3 | 5 |
| Crit Chance [%] | 2 | 3 | 4 | 6 | 8 | 10 |
| Crit Factor | 2 | 4 | 6 | 8 | 12 | 15 |
| Attack Range [m] | 2 | 4 | 8 | 12 | 20 | 30 |
| Damage / Meter [m] | 0.005 | 0.01 | 0.025 | 0.04 | 0.075 | 0.15 |
| Multishot Chance [%] | n/a | 3 | 5 | 7 | 10 | 13 |
| Multishot Targets | n/a | n/a | 1 | 2 | 3 | 4 |
| Rapid Fire Chance [%] | n/a | 2 | 4 | 6 | 9 | 12 |
| Rapid Fire Duration | n/a | 0.4s | 0.8s | 1.4s | 2.5s | 3.5s |
| Bounce Shot Chance | n/a | 2% | 3% | 5% | 9% | 12% |

**Not visible in this Tower Hub capture:** 7 Cannon rows. Their identities may be present in the SDK list, but no Tower Hub values are inferred here.

### Armor — Tower Hub rows 1–10 of 17

| Substat | Common | Rare | Epic | Legendary | Mythic | Ancestral |
|---|---:|---:|---:|---:|---:|---:|
| Health Regen [%] | 20 | 40 | 60 | 100 | 200 | 400 |
| Defense [%] | 1 | 2 | 3 | 5 | 6 | 8 |
| Defense Absolute [%] | 15 | 25 | 40 | 100 | 500 | 1000 |
| Thorns Damage | n/a | n/a | 2 | 4 | 7 | 10 |
| Lifesteal [%] | n/a | n/a | 0.3 | 0.5 | 1.5 | 2.0 |
| Knockback Chance [%] | n/a | n/a | 2 | 4 | 6 | 9 |
| Knockback Force | n/a | n/a | 0.1 | 0.4 | 0.9 | 1.5 |
| Orb Speed | n/a | n/a | 1 | 1.5 | 2 | 3 |
| Orbs | n/a | n/a | n/a | n/a | 1 | 2 |
| Shockwave Size | n/a | n/a | 0.1 | 0.3 | 0.7 | 1 |

**Not visible in this Tower Hub capture:** 7 Armor rows.

### Generator — Tower Hub rows 1–10 of 13

| Substat | Common | Rare | Epic | Legendary | Mythic | Ancestral |
|---|---:|---:|---:|---:|---:|---:|
| Cash Bonus | 0.1 | 0.2 | 0.3 | 0.5 | 1.2 | 2.5 |
| Cash / Wave | 30 | 50 | 100 | 200 | 500 | 1000 |
| Coins / Kill Bonus | 0.1 | 0.2 | 0.3 | 0.4 | 0.5 | 0.6 |
| Coins / Wave | 20 | 35 | 60 | 120 | 200 | 350 |
| Free Attack Upgrade [%] | 2 | 4 | 6 | 8 | 10 | 12 |
| Free Defense Upgrade [%] | 2 | 4 | 6 | 8 | 10 | 12 |
| Free Utility Upgrade [%] | 2 | 4 | 6 | 8 | 10 | 12 |
| Interest / Wave [%] | n/a | n/a | 2 | 4 | 6 | 8 |
| Recovery Amount [%] | n/a | n/a | 3 | 5 | 7 | 10 |
| Max Recovery | n/a | n/a | 0.4 | 0.7 | 1.0 | 1.5 |

**Not visible in this Tower Hub capture:** 3 Generator rows.

### Core — Tower Hub rows 1–10 of 26

| Substat | Common | Rare | Epic | Legendary | Mythic | Ancestral |
|---|---:|---:|---:|---:|---:|---:|
| Golden Tower - Bonus | n/a | n/a | 1 | 2 | 3 | 4 |
| Golden Tower - Duration [s] | n/a | n/a | n/a | 2 | 4 | 7 |
| Golden Tower - Cooldown [s] | n/a | n/a | n/a | -5 | -8 | -12 |
| Black Hole - Size [m] | 2 | 4 | 6 | 8 | 10 | 12 |
| Black Hole - Duration [s] | n/a | n/a | n/a | 2 | 3 | 4 |
| Black Hole - Cooldown [s] | n/a | n/a | n/a | -2 | -3 | -4 |
| Spotlight - Bonus | 1.2 | 2.5 | 3.5 | 10 | 15 | 20 |
| Spotlight - Angle* | n/a | n/a | 3 | 6 | 11 | 15 |
| Chrono Field - Duration [s]* | n/a | n/a | n/a | 4 | 7 | 10 |
| Chrono Field - Speed Reduction [%] | n/a | n/a | 3 | 8 | 11 | 15 |

**Not visible in this Tower Hub capture:** 16 Core rows.

### Row-visibility accounting and unresolved comparisons

| Family | Tower Hub family count | Rows transcribed | Rows not exposed in retrieved page body |
|---|---:|---:|---:|
| Cannon | 17 | 10 | 7 |
| Armor | 17 | 10 | 7 |
| Generator | 13 | 10 | 3 |
| Core | 26 | 10 | 16 |
| **Total** | **73** | **40** | **33** |

The 33 unexposed Tower Hub rows remain **not observed**, even though the SDK provides a full reference table. This is the precise remaining Tower Hub row-visibility gap. The existing Critical Chance Epic/Legendary/Mythic discrepancy remains: Tower Hub shows +4/+6/+8%, while SDK 0.14.1 shows +6/+8/+10%. Other representation differences (for example Defense Absolute and Damage / Meter) need unit-aware comparison rather than text equality.

Sources:
- [Tower Hub Sub-Module Effects HTML snapshot](https://www.tower-hub.com/wiki/module/sub-module-effects), last verified 2026-07-29.
- [Tower Hub current indexed Sub-Module Effects result](https://www.tower-hub.com/wiki/module/sub-module-effects), last verified 2026-10-28.
- [Pinned SDK substats.ts](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/modules/substats.ts).


## Tower Hub ↔ SDK 0.14.1 raw-literal discrepancy recheck — 2026-12-07

A second pass compared the exact 10 visible Tower Hub rows in each family against the pinned SDK literal `src/data/modules/substats.ts` values, rather than relying only on the earlier Critical Chance note. This pass adds several source differences that must remain separate; it does not infer any missing Tower Hub rows.

| Substat | Rarity / scope | Tower Hub visible value | SDK 0.14.1 literal | Disposition |
|---|---|---:|---:|---|
| Critical Chance | Epic | +4% | +6% | Existing source mismatch |
| Critical Chance | Legendary | +6% | +8% | Existing source mismatch |
| Critical Chance | Mythic | +8% | +10% | Existing source mismatch |
| Critical Factor | Epic | 6 | +5x | Potential value/source mismatch; retain raw units |
| Multishot Chance | Common | n/a | +0.3 | Availability/value mismatch; SDK literal has no percent suffix |
| Golden Tower - Cooldown | Legendary | -5s | -6s | Newly identified one-second source mismatch |
| Chrono Field - Duration | Legendary | +4s | 43s | Existing malformed-looking SDK literal retained exactly; not silently corrected |
| Damage / Meter | All six rarities | 0.005 / 0.01 / 0.025 / 0.04 / 0.075 / 0.15 | +3% / +5% / +7% / +14% / +20% / +30% | Unit/scale unresolved; not a direct numeric comparison |

The following visible entries were checked and match at the displayed level after preserving the source's unit conventions: Cannon Attack Speed, Attack Range, Multishot Targets, Rapid Fire Chance/Duration and Bounce Shot Chance; the 10 visible Armor entries; the 10 visible Generator entries; and the other visible Core entries (Golden Tower Bonus/Duration, Black Hole Size/Duration/Cooldown, Spotlight Bonus/Angle and Chrono Field Speed Reduction). This statement applies only to the 40 rows exposed in the retrieved page body.

**Interpretation controls:**
- Do not choose a winning source for Critical Chance, Critical Factor, Multishot Chance or Golden Tower Cooldown without a version-matched in-game capture.
- Preserve the raw SDK `43s` Chrono Field Duration literal as a source-data anomaly; the Tower Hub `+4s` value is not permission to rewrite the SDK value.
- Do not compare Damage / Meter values until the scale/unit convention is established.
- Tower Hub still exposes only 40 of 73 rows in the retrieved body. The remaining 33 rows are still `NOT OBSERVED`; SDK rows are not substituted into Tower Hub columns.

Sources: [Tower Hub Sub-Module Effects](https://www.tower-hub.com/wiki/module/sub-module-effects), last verified 2026-10-28; [pinned SDK substats.ts](https://github.com/TmRxJD/TheTowerSDK/blob/9a95672578fa064d71ddd54fad2ce5027a310b3a/src/data/modules/substats.ts), SDK 0.14.1 commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`.
