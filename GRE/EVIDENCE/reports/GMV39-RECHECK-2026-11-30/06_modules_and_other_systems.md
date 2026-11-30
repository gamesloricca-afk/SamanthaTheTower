# 06 — Modules and Other Systems

## Modules

The Modules domain contains 108 type records. Its named declarations include:
- Module slot/type declarations: `AssistModuleSlot`, `AssistModuleSlotType`, `DevPanelModuleTypes`.
- Rarity/effect declarations: `DevPanelModuleRarity`, `DevPanelAssistModuleEfficiencies`, `ModuleType`, `ModuleRarity`, `EffectRarity`, `ModuleBenefitType`, `SubstatsClusterType`, `SubstatsCluster`.
- Runtime/UI/data declarations: `ModuleManager`, `ModuleItem`, `ModuleInfo`, `ModuleEffect`, `ModuleRegistry`, `ModulePresetData`, `ModulePresetsUI`, `ModuleDetailsUI`, `ModuleInfoUI`, `ModuleInventoryItem`, `ModuleBanner`, `ModuleBannerData`, `ModuleBannerModule`, `ModuleBulkViewer`, `ModuleShatterItem`, `ModuleUnmergeUI`, `ModuleRestoreAndMaxUI`, and related UI/helper types.

### Module families and rarity declarations

The metadata declares four module families:
- Cannon
- Armor
- Generator
- Core

Rarity labels include Common, Rare, RarePlus, Epic, EpicPlus, Legendary, LegendaryPlus, Mythic, MythicPlus, Ancestral, and Ancestral1–Ancestral5 in the development-panel enum. A separate rarity enum appears in the export; inspect the exact enum/type before mapping numeric values across the two representations.

Effect groups include:
- UniqueEffect
- MainEffect
- Substat

The metadata also declares substat clusters and benefit-type labels. The complete labels and source indices are in `GRE/1/09_modules.md` and `GRE/1/09_modules.json`.

### Module names

A candidate constant `NUM_DEFINED_MODULES = 53` appears in the decoded constants list. This is not an extracted, verified list of 53 player-facing module names. The metadata's type names are primarily classes, enums, data structures, and UI components. Do not invent the unique module catalogue from the count.

### Module management and cost interfaces

Declared `ModuleManager` interfaces include:
- Buy/create modules from banners and bulk purchases.
- Equip/unequip modules and apply presets.
- Merge, unmerge, restore, and shatter.
- Determine rarity, merge requirements, and max level by rarity.
- Calculate level-up costs in coins and shards.
- Calculate reroll costs and benefits.
- Roll and filter substats, including deterministic candidate selection.
- Manage primary/assist slots and assist efficiencies.
- Retrieve unique/main/substat benefits.

### Candidate module constants

- `UNMERGE_COST = 20`
- `PITY = 150`
- `RARE_PITY = 10`
- `INVENTORY_LIMIT = 350`
- `MODULE_DROP_COOLDOWN = 5`
- `MODULE_DROP_COOLDOWN_CHAMPION = 5`
- `MODULE_HISTORY_LIMIT = 150`
- `ASSIST_MODULE_SLOT_UNLOCK_COST = 1000`
- `ASSIST_MODULE_UNIQUE_EFFECT_EFFICIENCY_MAX_LEVEL = 3`
- `ASSIST_MODULE_MAIN_EFFECT_EFFICIENCY_MAX_LEVEL = 99`
- `ASSIST_MODULE_SUBSTAT_EFFICIENCY_MAX_LEVEL = 69`
- `MODULE_BASE_PRESETS = 2`
- `deterministicRollAttemptsPerSlot = 5000`

All values above are decoded candidates. Do not infer currency, time unit, probability meaning, or current live balance without use-site and version evidence.

## Bots and Guardians

The package has separate domains for Bots (42 type records) and Guardians (65 type records). The Bots declaration includes interfaces for bot level-up costs, benefits, Plus unlocks/levels, respec, cooldown timers, and Synchronicity. Candidate values include Bot Plus unlock cost 1250 and Synchronicity unlock cost 1500; units and current applicability are not established from metadata alone.

Guardian declarations and Guardian-related Enemy/Main handlers exist in the GRE exports. Treat any claimed synergy as an investigation lead until implementation or external/runtime evidence supports it.

## Economy and progression

The Economy and Progression domain contains 137 type records. It includes currency, currency audit/tracking, lifetime counters, currency categories, missions, events, milestones, rewards, Bots, ModuleManager, Main, PlayerData, and other economy-facing structures.

The declarations show that the source tracks multiple currencies and transaction categories (including Workshop upgrades/respec, Lab upgrade/rush/slot unlock, UW purchase/upgrade, module purchase/upgrade/reroll, Guardian, Vault, and other sources). This is useful for identifying economy event categories, not proof of exact current price tables.

## Formula and calculation index

The Formulas and Calculations domain contains 57 type records and includes `Enemy`, `Lab`, `ModuleManager`, `Main`, `StatsValueCalculator`, and `UltimateWeaponStats`. It is a navigation index for further source work; the method bodies required to reconstruct formulas are absent from this metadata package.

## Cross-system rule

A shared type, field name, method name, or domain overlap is not enough to create a confirmed SSD edge. Record the declaration and its source location first; create a confirmed relationship only when the trigger, direction, target, effect, and evidence level are supported.
