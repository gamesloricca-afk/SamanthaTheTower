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
