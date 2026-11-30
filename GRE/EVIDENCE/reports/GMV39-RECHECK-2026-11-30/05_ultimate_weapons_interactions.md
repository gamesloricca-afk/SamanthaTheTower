# 05 — Ultimate Weapons and Cross-System Interaction Leads

## UW identifiers

The metadata declares nine UW identifiers:
1. Chain Lightning
2. Smart Missiles
3. Death Wave
4. Chrono Field
5. Inner Land Mines
6. Golden Tower
7. Poison Swamp
8. Black Hole
9. Spotlight

The enum also declares `None`. These identifiers are confirmed as declarations in this binary's metadata. Their numeric values are decoded candidates. This is not proof that the list is the complete catalog for a later/current live build.

## UW stat getter interfaces

The shared `Main` type declares getters for:
- Chain Lightning: damage, quantity, chance.
- Smart Missiles: damage, quantity, cooldown.
- Death Wave: damage, quantity, cooldown.
- Chrono Field: duration, speed reduction, cooldown.
- Inner Land Mines: damage, quantity, cooldown.
- Golden Tower: bonus, duration, cooldown.
- Poison Swamp: damage, duration, cooldown.
- Black Hole: size, duration, cooldown.
- Spotlight: bonus, angle, quantity.

The metadata also declares `GetUltimateWeaponAppliedLevel`, `GetUltimateWeaponFullBenefit`, `GetUltimateWeaponCost`, `UpgradeUltimateWeaponCostCalc`, `GetUltimateWeaponPlusUpgradeCostForLevel`, `UpgradeUltimateWeaponBenefit`, and related Plus-upgrade interfaces.

These method names establish available interfaces only. They do not expose numeric upgrade curves, Stone costs, cooldown calculations, Plus unlock conditions, or modifier order.

## Enemy-level UW handlers

The `Enemy` type declares handlers including:
- Damage/effects: `BlackHoleDamage`, `BlackHolePlusDamage`, `DeathwaveFinalDamage`, `SmartMissilesDamage`, `ApplySmartMissilesDamage`, `InnerLandMineDamage`, `ApplyILMDamage`, `LightningDamage`, `LightningPlusDamage`, and `SwampDamage`.
- Economy/rewards: `BlackHoleCoinBonus`, `SpotlightCoinBonus`, `DeathWaveCoinBonus`, and `DeathWaveCellBonus`.
- Additional related state/handlers: Death Wave marking, Black Hole occupancy/time, Chain Lightning hit state, and Smart Missile stack-hit registration.

The existence of these handlers supports a cross-system investigation map: UWs have declared connections to Enemy combat state and/or enemy-linked rewards. It does **not** prove that every handler is called in the same event, that bonuses stack, or that the effects are multiplicative/additive.

## Other cross-system leads

- `GetAverageUltimateCooldownMultiverseNexus` is declared in `Main`; the formula and exact UW set included are not established by the declaration.
- UW getter methods accept a parameter named `includeInBattleModifiers` in the inspected signatures; the precise modifier set and evaluation order are not established.
- Enemy and Main declarations connect UW damage/reward handlers with the broader combat and economy systems.
- Bots, Modules, Guardians, Cards/Masteries, Workshop, and Research also have cross-domain declarations in the existing GRE package. Co-occurrence in a shared type is not proof of a runtime synergy edge.

## Evidence requirements for a synergy claim

For every proposed relationship, capture:
- Source and exact version/commit.
- Exact symbol(s) and source locations.
- Whether the evidence is declaration, implementation, external statement, player observation, or runtime measurement.
- Trigger condition and affected target.
- Order, duration, caps, stacking, and units only when supported.
- Conflicts and unknowns.

Until implementation or independent evidence is available, store these as investigation leads, not confirmed SSD relationships.
