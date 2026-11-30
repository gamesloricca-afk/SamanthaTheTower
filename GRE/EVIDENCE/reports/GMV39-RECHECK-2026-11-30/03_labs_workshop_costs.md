# 03 — Labs, Workshop, Enhancements, and Costs

## Research / Labs

The Research domain contains 15 type records. Its principal `Lab` type is recorded as Type #525 with 181 fields, 75 methods, and 3 properties.

Declared Lab/research interfaces include:
- `LabCalculations`
- `LabAssignResearch`
- `IncrementLabResearchLevel`
- `ResearchRequirementsMet`
- `AnyResearchAvailable`
- `InstantCompleteCostCalc`
- `LabUpgradeCostCalc`
- `CalculateLabRushGoldBoxDiscount`
- `GetNumGoldBoxLabs`
- `BoostHours` and `BoostMultiplier`
- `ResearchComplete` and research-completion handlers.

Related types include `CompletedLab`, `ResearchCategory`, `Step`, `LabClock`, `LabSpeedUp`, and `LabTimeManager`. The `LabSpeedUp` declarations include `UpdateResearchCostsFromRemoteConfig`-style remote-config updating for speed-up costs (see exact source export before quoting the exact signature).

### Research categories

The metadata export lists these candidate enum labels:
- Main
- Attack
- Defense
- Utility
- Ultimate
- Cards
- Perks
- Bots
- Enemies
- Modules
- Favorites

The labels are present as declarations. Numeric enum assignments shown in the GRE Markdown are decoded candidates, not runtime-verified values.

### Candidate constants

- `Lab.RESEARCH_LIMIT = 260` — decoded candidate; not established as a current live cap.
- `Lab.LAB_RUSH_GOLD_BOX_DISCOUNT = 0.0149999997` — decoded candidate; unit, application, and current live value are not established.

### Lab prices and duration

The metadata declares Lab cost/upgrade/rush calculation methods, but the uploaded metadata package does not contain their method bodies or a complete research catalogue/configuration table. Therefore it does **not** establish:
- Coin cost per research or per level.
- Research duration per research/level.
- Cell speed-up prices or exact rush conversion.
- Lab slot unlock prices.
- Full prerequisite/dependency trees.
- Whether remote configuration overrides a candidate constant.
- Current maximum research level for each individual lab.

Do not fabricate a Lab price table from method names or candidate constants. Use a version-scoped implementation/configuration source if these exact values are required.

## Workshop

The Workshop domain contains 35 type records. There is no dedicated `Workshop` class among the named types in this domain view. The principal declarations are located in shared `Main` and `PlayerData` types.

### Upgrade categories

The `UpgradeType` declaration distinguishes nine labels:
- Attack, Defense, Utility
- WorkshopAttack, WorkshopDefense, WorkshopUtility
- EnhancementAttack, EnhancementDefense, EnhancementUtility

`WorkshopPanelTabs` separately declares Attack, Defense, Utility, and UltimateWeapon. These two enums are different concepts and must not be merged.

### Cost and purchase interfaces

Declared methods include:
- `AddUpgradeCostMultiplier`
- `GetUpgradeCostMultiplier`
- `MultBuyCalc`
- `MultBuySpecial`
- `UpgradeCostCalc`
- `UpgradeDefenseCostCalc`
- `UpgradeUtilityCostCalc`
- `UpgradeWorkshopCostCalc`
- `UpgradeUltimateEnhancementCostCalc`
- `UpgradeEnhancementCostCalc`
- `CalculateEnhancementCosts`
- Workshop Attack/Defense/Utility purchase handlers
- `WorkshopUpgradeTier`
- `WorkshopRespec` and `WorkshopEnhancementRespec`

These declarations establish that separate cost and purchase interfaces exist. They do not reveal formulas, exponents, rounding, tier gates, max-buy behavior, transaction order, or refund rules.

### Workshop state and persistence

The shared `Main` and `PlayerData` records declare fields for:
- Upgrade levels, costs, base costs, maximum levels, and multipliers.
- Attack/Defense/Utility and Workshop category levels.
- Tier unlocks and highest-ever unlocked tiers.
- Preset-specific levels and spending totals.
- Coins spent in Workshop and Enhancements.
- Free-upgrade chances, counters, and lock state.
- Enhancement levels, costs, tiers, and category-specific state.
- Workshop preset index/name and respec interfaces.

These are save/state schema declarations, not actual values for a player's account and not proof that every field is currently active.

### Candidate Workshop constants

- `WORKSHOP_BASE_PRESETS = 2` — decoded candidate.
- `workshopRespecCost = 150` — decoded candidate; currency/unit, applicability, and current live value are not established by this metadata alone.
- `ORB_MIN_DISTANCE_WORKSHOP = 6` — decoded candidate; do not infer unit or current UI behavior.

### Workshop prices

The binary metadata does not provide a complete per-upgrade price table. It identifies calculation entry points, but method bodies and the external balance/config data needed to reconstruct the table are absent. Treat exact Workshop prices, growth exponents, tier multipliers, multi-buy rounding, and respec refund behavior as **NOT ESTABLISHED**.

## Workshop Enhancements

Domain 07 contains 34 type records and substantially overlaps Domain 06. It does not introduce a dedicated named Enhancement class in the domain view. Enhancement-specific members are declared on shared `Main` and `PlayerData`.

The metadata names Attack, Defense, and Utility enhancement tracks and separate unlock, cost, level, and purchase interfaces. Candidate count constants are:
- `ATTACK_ENHANCEMENT_COUNT = 6`
- `DEFENSE_ENHANCEMENT_COUNT = 6`
- `UTILITY_ENHANCEMENT_COUNT = 6`

These are decoded candidates. They do not prove the currently visible enhancement catalogue or the meaning of the count (defined items, unlocked rows, or another internal count).

## Cost-related candidate values in the full package

Other candidate values are catalogued in [07_candidate_constants.json](07_candidate_constants.json). They include module unmerge/assist-slot values, bot unlock values, and other decoded constants. All remain candidate-only until type, unit, context, and use-site validation is available.
