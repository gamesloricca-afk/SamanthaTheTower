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
