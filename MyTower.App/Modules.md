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
